---
title: "Inheritance... (OOP)D-3 [inheritance, Types of inheritance, Method overriding]"
slug: "inheritance-oopd-3-inheritance-types-of-inheritance-method-overriding"
author: "Nandhini"
source: "devto_webdev"
published: "Wed, 16 Dec 2026 05:45:09 +0000"
description: "Inheritance Inheritance allows a new class (child class) to aquire properties and methods of an Existing class (parent class) . It helps in code reusability ..."
keywords: "class, inheritance, method, sound, child, animal, dog, parent"
generated: "2026-12-16T05:46:12.650252"
---

# Inheritance... (OOP)D-3 [inheritance, Types of inheritance, Method overriding]

## Overview

Inheritance Inheritance allows a new class (child class) to aquire properties and methods of an Existing class (parent class) . It helps in code reusability and creating a relationship between classes. Example., class Animal{ void eat(){ System.out.println("Animal makes sound"); } } class Dog{ void bark(){ System.out.println("Dog barks"); } } Types of Inheritance 1 . Single Inheritance => one child class inherit from one parent class. 2 . Multi-level Inheritance => A class inherit from a class which is also a child class. 3 . Hierarchical Inheritance => Multiple child classes inherit from one parent class. 4 . Multiple Inheritance => one class inherit from multiple classes. [Note: Java doesn't directly support this, it can be achieved using interfaces.] 5 . Hybrid Inheritance => Combination of two or more types. Method Overriding Method overriding allows a child class to perform specific implementation of a method which is already defined in parent class. It is achieved using same method name, return type and parameters. Example., class Animal{ void sound(){ System.out.println("Animal makes sound"); } } class Dog{ void sound(){ System.out.println("Dog barks"); } } Here, sound() method of Dog class overrides sound() method of Animal class. yet to learn further...

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nandhu_1105/inheritance-oopd-3-inheritance-types-of-inheritance-method-overriding-2h3

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
