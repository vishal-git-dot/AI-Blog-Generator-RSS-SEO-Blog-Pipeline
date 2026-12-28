---
title: "Four Silent Bugs I Fixed in Hugging Face and Kornia Internals"
slug: "four-silent-bugs-i-fixed-in-hugging-face-and-kornia-internals"
author: "Aryan"
source: "devto_python"
published: "Mon, 28 Dec 2026 15:44:34 +0000"
description: "Reading through training loops and storage layers in mature ML libraries usually pays off in unexpected places. The bugs that survive longest rarely throw a ..."
keywords: "default, frozen, kornia, when, inside, through, file, parameters"
generated: "2026-12-28T15:59:50.586669"
---

# Four Silent Bugs I Fixed in Hugging Face and Kornia Internals

## Overview

Reading through training loops and storage layers in mature ML libraries usually pays off in unexpected places. The bugs that survive longest rarely throw a clean exception. They quietly corrupt an optimizer group, leave a reference weight uninitialized, or truncate a file past a buffer boundary while tests keep passing. Over the past couple of weeks I tracked down and fixed four such issues across sentence-transformers , trl , datasets , and kornia . Each one had a small root cause that is easy to run into in your own PyTorch code as well. 1. Frozen parameters leaking through regex learning rate maps In huggingface/sentence-transformers ( PR #4609 ), BaseTrainer.get_optimizer_cls_and_kwargs skipped parameters with requires_grad=False when creating default optimizer groups, yet forgot that check inside the learning_rate_mapping branch. If you trained with GISTEmbedLoss(model, guide) (where guide is frozen) and passed a regex like {r"embeddings\.": 1e-4} , every matching frozen guide tensor ended up inside optimizer.param_groups . Worse, if a regex matched only frozen weights, the trainer silently built a frozen group instead of raising a ValueError , and could leave empty {"params": []} groups behind. The fix filters learning_rate_mapping candidates by p.requires_grad , raises a clear ValueError when a pattern matches only frozen parameters, and prunes any group emptied during reassignment. 2. Substring matching missing nn.ParameterDict adapters in RLHF trainers In huggingface/trl ( PR #9136 ), DPOTrainer , GRPOTrainer , KTOTrainer , and RLOOTrainer copy weights from the active "default" PEFT adapter into a frozen "ref" adapter before training starts. The copy loop filtered parameter names with ".default." in name . That works for standard LoRA nn.ModuleDict weights such as lora_A.default.weight , where "default" sits in the middle of the path. It silently skips every PEFT adapter stored in an nn.ParameterDict , whose names end with .default : Embedding LoRA ( lora_embedding_A.default , lora_embedding_B.default ) trainable_token_indices ( trainable_tokens_delta.default ) IA3 ( ia3_l.default ) Splitting on . and matching "default" as a path segment (replacing the last "default" segment with "ref" ) fixed all four trainers so the initial "default" and "ref" logits match exactly. 3. Negative slice offsets and 64 KiB line truncation in block cached file reads In huggingface/datasets ( PR #9365 ), SharedBlockCacheFileSystem and CachedBlockFile had three subtle mismatches with fsspec semantics: cat_file(path, start=-8) is commonly used to read Parquet, ZIP, or MP4 footers from the end of a file. Because negative start values were clamped to 0 instead of resolved against size ( max(0, size + offset) ), footer reads returned the entire file, while negative end offsets returned b"" . Inside CachedBlockFile.readline() , the implementation read at most one 64 KiB block ( 1 << 16 ), so any wide JSONL or CSV row past 64 KiB got silently split across calls. It also used bytes.splitlines(keepends=True) , which splits binary streams on bare \r bytes instead of only b"\n" . Finally, setting max_memory=0 to disable caching still cached empty 0 byte files because the check only tested size > self.max_memory . 4. float16 overflow in profiler metrics under autocast In kornia/kornia ( PR #7075 ), gram_similarity , cosine_similarity , and l2_normalized inside kornia.profiler could overflow to NaN or lose precision when evaluated on float16 or bfloat16 feature maps, or even on float32 tensors when called inside a half precision torch.autocast block. Upcasting through _at_least_float32 (while leaving complex tensors untouched) and wrapping gram_similarity with _autocast_disabled resolved the overflow. In the same PR, AugmentationPipeline in mode="individual" also stopped silently overwriting earlier entries when the same augmentation type appeared twice with different parameters, disambiguating repeated keys as f"{name}_{idx}" . Working through these bugs also pushed me to publish two small open source tools I now run locally before opening PRs or shipping adapters: lorascope for CPU LoRA diagnostics and pytorch-agent-skills for deterministic PyTorch, PEFT, RAG, and dataset audit scripts. GitHub: https://github.com/Smartkamel

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/smartkamel/four-silent-bugs-i-fixed-in-hugging-face-and-kornia-internals-3k4n

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
