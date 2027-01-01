---
title: Understanding RAG: Its Role in the AI Workflow
titleDe: Optional German title
date: 2027-01-01
author: Jenny
excerpt: Study note
excerptDe: Optional German sentence.
---

## What is RAG?

RAG（Retrieval-Augmented Generation，检索增强生成）是一种通过检索外部知识来增强大语言模型（LLM）生成能力的技术架构。

在企业应用场景中，RAG 可以将企业内部文档、业务数据、产品说明、历史案例以及行业知识等作为外部知识来源，使 AI 能够基于特定业务场景生成更加准确、相关且具有时效性的回答。

这一过程通常不需要重新训练模型，而是通过动态补充 Context（上下文）来影响模型的输出。

<img width="2286" height="1026" alt="image" src="https://github.com/user-attachments/assets/dcf12bf4-1d4e-414d-b6c9-d7e2f035f8bf" />

## How does RAG work?

一个典型的 RAG Workflow 可以拆分为五个核心步骤，分别属于两个阶段。

### Phase I: Knowledge Base Preparation

**Step 1 — Chunking（切片）**

将原始文档清洗、解析并拆分为较小的信息单元，以便后续检索。

常见的切片策略包括：

- Fixed-size Chunking：根据固定字符数或 Token 数切片。
- Structure-based Chunking：根据标题、段落或文档结构切片。
- Semantic Chunking：根据信息的语义关联性切片。

Chunk Size 和 Chunk Overlap 的设置会影响信息的完整性及检索效果。

**Step 2 — Indexing（索引）**

对切片后的内容建立索引。

在常见的 Vector-based RAG 中，通过 Embedding Model 将文本转换为向量，并将向量、原始文本及相关 Metadata 存储在向量数据库或检索系统中。

索引也可以采用关键词检索，或者结合向量与关键词的 Hybrid Search。

### Phase II: Retrieval and Generation

**Step 3 — Retrieval（检索）**

当用户提出问题时，系统根据 Query 从知识库中检索相关的信息片段。

**Step 4 — Context Processing（上下文处理）**

对检索结果进行进一步处理，例如：

- Reranking：重新排列检索结果。
- Filtering：过滤不相关或不符合权限要求的信息。
- Context Assembly：将筛选后的信息组织成适合 LLM 使用的上下文。

**Step 5 — Generation（生成）**

将用户的问题、检索得到的上下文以及相关指令共同输入 LLM，由模型生成最终答案。

## Evaluation of RAG

RAG 的评估可以分为两个层面。

### Retrieval Evaluation

评估系统是否能够找到正确且充分的信息。

- Recall：相关信息中有多少被成功检索。
- Precision：检索返回的信息中有多少是真正相关的。
- MRR / NDCG：相关信息是否被排列在靠前的位置。

### Generation Evaluation

评估 LLM 是否能够有效利用检索到的信息。

- Faithfulness：答案是否有检索内容作为事实依据。
- Answer Relevance：答案是否与用户的问题相关。
- Answer Correctness：答案是否正确。

检索结果准确并不必然意味着最终生成的答案准确，因此两个阶段需要分别进行评估。

## Optimization and Maintenance

RAG 的开发通常是一个持续迭代的过程。

需要测试和调整的变量包括：

- Chunking Strategy
- Chunk Size and Overlap
- Embedding Model
- Retrieval Method
- Top-K
- Reranking Strategy
- Prompt Design

在企业实际应用中，还需要考虑知识库的版本管理、文档更新、访问权限、响应时间以及运行成本。

当原始文档发生变更时，需要同步更新相关内容及其索引，并通过 Regression Testing 验证更新是否影响已有问题的回答质量。

