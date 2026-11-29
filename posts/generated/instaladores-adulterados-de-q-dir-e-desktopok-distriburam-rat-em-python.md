---
title: "Instaladores adulterados de Q-Dir e DesktopOK distribuíram RAT em Python"
slug: "instaladores-adulterados-de-q-dir-e-desktopok-distriburam-rat-em-python"
author: "guiadeti"
source: "devto_python"
published: "Sun, 29 Nov 2026 19:37:25 +0000"
description: "Instaladores adulterados circularam pelo site oficial Pesquisadores da AhnLab identificaram instaladores de Q-Dir e DesktopOK modificados para distribuir um ..."
keywords: "arquivos, dir, desktopok, rat, python, para, malware, instaladores"
generated: "2026-11-29T20:13:43.840144"
---

# Instaladores adulterados de Q-Dir e DesktopOK distribuíram RAT em Python

## Overview

Instaladores adulterados circularam pelo site oficial Pesquisadores da AhnLab identificaram instaladores de Q-Dir e DesktopOK modificados para distribuir um trojan de acesso remoto (RAT) desenvolvido em Python. Os arquivos foram encontrados no site oficial da SoftwareOK e também durante atualizações de programas legítimos já instalados. As versões confirmadas como comprometidas são Q-Dir 12.85.0.0, 12.84.0.0 e 12.83.0.0, além de DesktopOK 12.85.0.0 e 12.82.0.0. Divergências nos hashes SHA-256 e códigos adicionais para baixar e executar arquivos maliciosos revelaram a adulteração. O Q-Dir, também chamado Quad Directory Explorer, é um gerenciador de arquivos gratuito para Windows. O DesktopOK salva e restaura a posição dos ícones na área de trabalho; mesmo com as alterações, os dois utilitários continuavam funcionando normalmente, o que podia reduzir a suspeita dos usuários. Componentes baixados instalam o malware Durante a instalação, os programas legítimos são executados enquanto dois componentes são baixados do servidor mail.c1a2[.]top. O arquivo 7zr.exe é uma ferramenta legítima do 7-Zip usada para descompactar arquivos; dsv2_py39_agent.7z contém o malware e o ambiente de execução Python. RAT mantém acesso e coleta dados Após a instalação, o RAT cria persistência por meio de uma tarefa agendada que se apresenta como Microsoft Edge e se conecta a um servidor de comando e controle (C2). Essa conexão permite aos invasores executar comandos shell e código Python, enviar e baixar arquivos e capturar imagens da tela. O malware também coleta informações sobre o sistema operacional, o dispositivo e os processos em execução, além de verificar soluções de segurança instaladas. Entre os fabricantes monitorados estão AhnLab, ESTSecurity, Hauri, CrowdStrike, SentinelOne, Trend Micro, Avast, McAfee, ESET, Symantec, Kaspersky, Bitdefender, Sophos, Fortinet, Elastic e Malwarebytes. Os dados coletados são enviados ao servidor C2 e podem orientar as próximas etapas do ataque ou a distribuição de cargas maliciosas capazes de tentar contornar as proteções encontradas. A AhnLab não atribuiu a campanha a um grupo conhecido; comentários em chinês no código apenas sugerem que os desenvolvedores ou operadores podem usar um ambiente de língua chinesa. Verificações devem ir além da reinstalação A AhnLab recomenda que quem instalou ou atualizou recentemente Q-Dir ou DesktopOK verifique a integridade dos arquivos baixados e investigue possíveis sinais de comprometimento. Desinstalar e reinstalar os utilitários pode não remover o RAT, pois ele estabelece mecanismos próprios de persistência no sistema. As verificações devem incluir ambientes Python suspeitos, tarefas agendadas, arquivos relacionados ao malware e conexões externas desconhecidas. A empresa também recomenda atualizar as soluções antivírus e realizar uma varredura completa do sistema para procurar outros indícios de infecção. Confira mais em: https://guiadeti.com.br/noticias/instaladores-q-dir-desktopok-adulterados-malware/

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/guiadeti/instaladores-adulterados-de-q-dir-e-desktopok-distribuiram-rat-em-python-2ja1

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
