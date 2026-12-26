---
title: 论文阅读 - ICLR2027 满分论文
description: "论文满分只是在本次 ICLR 的结果, 不能代表其获得 Oral, 也不能证明其内容含金量"
date: 2026-11-21
image: https://media.iclr.cc/Conferences/ICLR2027/iclr-2027-hero-image.jpg
slug: paper-reading/iclr-2027-full
categories:
    - 论文
    - 计算机
tags: 
    - ICLR
materials:
    - text: "Context Language Models"
      url: https://arxiv.org/abs/2609.37725v1
      alias: CLM
    - text: "Parallel Decoding Distillation for Fast Image and Video Generation"
      url: https://arxiv.org/abs/2607.26004v1
      alias: PDD
    - text: "OSReward: Instituting Standardized Evaluation for Cross-Platform Computer-Use Reward Models"
      url: https://arxiv.org/abs/2607.28609v2
      alias: OSReward
references:
    - author: "Zhang et al., 2025"
      text: "Zhang, A. L., Kraska, T., and Khattab, O. Recursive Language Models. arXiv:2512.24601, 2025."
      alias: RLM
    - author: "Li et al., 2026"
      text: "Li, T., Zhang, J., Jurayj, W., Wang, X., Jin, C., Farajtabar, M., Nalisnick, E., and Khashabi, D. Self-Compacting Language Model Agents. arXiv:2606.23525, 2026."
      alias: Self-Compact
    - author: "Li et al., 2026"
      text: "Li, X., Ming, R., Chu, M., Shao, S., Jin, R., and Xiong, C. ACM: Agentic Context Management for Long Horizon Tasks. arXiv:2607.23809, 2026."
      alias: ACM
    - author: "Sun et al., 2025"
      text: "Sun, W., Lu, M., Ling, Z., Liu, K., Yao, X., Yang, Y., and Chen, J. Scaling Long-Horizon LLM Agent via Context-Folding. arXiv:2510.11967, 2025."
      alias: Context-Folding
    - author: "Zhou et al., 2026"
      text: "Zhou, Z., Qu, A., Wu, Z., Kim, S., Prakash, A., Rus, D., Zhao, J., Low, B. K. H., and Liang, P. P. MEM1: Learning to Synergize Memory and Reasoning for Efficient Long-Horizon Agents. International Conference on Learning Representations, 2026."
      alias: MEM1
    - author: "Agrawal et al., 2026"
      text: "Agrawal, L. A., Tan, S., Soylu, D., Ziems, N., Khare, R., Opsahl-Ong, K., Singhvi, A., Shandilya, H., Ryan, M. J., Jiang, M., et al. GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning. International Conference on Learning Representations, 2026."
      alias: GEPA
    - author: "Shao et al., 2024"
      text: "Shao, Z., Wang, P., Zhu, Q., Xu, R., Song, J., Bi, X., Zhang, H., Zhang, M., Li, Y. K., Wu, Y., et al. DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models. arXiv:2402.03300, 2024."
      alias: GRPO
    - author: "Zheng et al., 2024"
      text: "Zheng, L., Yin, L., Xie, Z., Sun, C., Huang, J., Yu, C. H., Cao, S., Kozyrakis, C., Stoica, I., Gonzalez, J. E., et al. SGLang: Efficient Execution of Structured Language Model Programs. Advances in Neural Information Processing Systems, 37:62557–62583, 2024."
      alias: SGLang
    - author: "Sharma, 2025"
      text: "Sharma, A. OpenEvolve: An Open-Source Evolutionary Coding Agent. https://github.com/algorithmicsuperintelligence/openevolve, 2025."
      alias: OpenEvolve
    - author: "Chen et al., 2025"
      text: "Chen, H., Zhang, K., Tan, H., Guibas, L., Wetzstein, G., and Bi, S. Pi-Flow: Policy-Based Few-Step Generation via Imitation Distillation. arXiv:2510.14974, 2025."
      alias: Pi-Flow
    - author: "Geng et al., 2025"
      text: "Geng, Z., Deng, M., Bai, X., Kolter, J. Z., and He, K. Mean Flows for One-Step Generative Modeling. arXiv:2505.13447, 2025."
      alias: MeanFlow
    - author: "Boffi et al., 2025"
      text: "Boffi, N. M., Albergo, M. S., and Vanden-Eijnden, E. How to Build a Consistency Model: Learning Flow Maps via Self-Distillation. arXiv:2505.18825, 2025."
      alias: Lagrangian-Flow-Maps
    - author: "Yin et al., 2024"
      text: "Yin, T., Gharbi, M., Park, T., Zhang, R., Shechtman, E., Durand, F., and Freeman, W. T. Improved Distribution Matching Distillation for Fast Image Synthesis. arXiv:2405.14867, 2024."
      alias: DMD2
    - author: "Gu et al., 2026"
      text: "Gu, Y., Fang, G., Jiang, Y., Mao, W., Han, S., Cai, H., and Shou, M. Z. AnyFlow: Any-Step Video Diffusion Model with On-Policy Flow Map Distillation. arXiv:2605.13724, 2026."
      alias: AnyFlow
    - author: "Tong et al., 2025"
      text: "Tong, S., Ma, N., Xie, S., and Jaakkola, T. Flow Map Distillation without Data. arXiv:2511.19428, 2025."
      alias: FreeFlow
    - author: "Lin et al., 2025"
      text: "Lin, H., Tan, X., Qin, Y., Xu, Z., Shi, Y., Li, Z., Li, G., Cai, S., Cai, S., Fu, C., Li, K., and Sun, X. CUARewardBench: A Benchmark for Evaluating Reward Models on Computer-Using Agent. arXiv:2510.18596, 2025."
      alias: CUARewardBench
    - author: "Lù et al., 2025"
      text: "Lù, X. H., Kazemnejad, A., Meade, N., Patel, A., Shin, D., Zambrano, A., Stańczak, K., Shaw, P., Pal, C. J., and Reddy, S. AgentRewardBench: Evaluating Automatic Evaluations of Web Agent Trajectories. arXiv:2504.08942, 2025."
      alias: AgentRewardBench
    - author: "Wang et al., 2025"
      text: "Wang, X., Wang, B., Lu, D., Yang, J., Xie, T., Wang, J., Deng, J., Guo, X., Xu, Y., Wu, C. H., et al. OpenCUA: Open Foundations for Computer-Use Agents. Advances in Neural Information Processing Systems, 2025."
      alias: OpenCUA
    - author: "Cheng et al., 2026"
      text: "Cheng, K., Li, Z., Ma, Z., Chen, N., Cao, J., Sun, Q., Ding, Z., Xu, F., Yan, H., Chen, J., et al. OpenMobile: Building Open Mobile Agents with Task and Trajectory Synthesis. arXiv:2604.15093, 2026."
      alias: OpenMobile
    - author: "Liu et al., 2026"
      text: "Liu, Z., Xie, J., Ding, Z., Li, Z., Yang, B., Wu, Z., Wang, X., Sun, Q., Liu, S., Wang, W., et al. ScaleCUA: Scaling Open-Source Computer Use Agents with Cross-Platform Data. International Conference on Learning Representations, 2026."
      alias: ScaleCUA
    - author: "Sun et al., 2025"
      text: "Sun, Q., Cheng, K., Ding, Z., Jin, C., Wang, Y., Xu, F., Wu, Z., Jia, C., Chen, L., Liu, Z., et al. OS-Genesis: Automating GUI Agent Trajectory Construction via Reverse Task Synthesis. Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 5555–5579, 2025."
      alias: OS-Genesis
    - author: "Xie et al., 2024"
      text: "Xie, T., Zhang, D., Chen, J., Li, X., Zhao, S., Cao, R., Hua, T. J., Cheng, Z., Shin, D., Lei, F., Liu, Y., Xu, Y., Zhou, S., Savarese, S., Xiong, C., Zhong, V., and Yu, T. OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments. Advances in Neural Information Processing Systems, Datasets and Benchmarks Track, 2024."
      alias: OSWorld
    - author: "Zhou et al., 2024"
      text: "Zhou, S., Xu, F. F., Zhu, H., Zhou, X., Lo, R., Sridhar, A., Cheng, X., Ou, T., Bisk, Y., Fried, D., Alon, U., and Neubig, G. WebArena: A Realistic Web Environment for Building Autonomous Agents. International Conference on Learning Representations, 2024."
      alias: WebArena
    - author: "Rawles et al., 2025"
      text: "Rawles, C., Clinckemaillie, S., Chang, Y., Waltz, J., Lau, G., Fair, M., Li, A., Bishop, W. E., Li, W., Campbell-Ajala, F., et al. AndroidWorld: A Dynamic Benchmarking Environment for Autonomous Agents. International Conference on Learning Representations, 2025."
      alias: AndroidWorld
---

第 15 届 ICLR 于 2027 年 4 月 26 日至 30 日在美国旧金山莫斯孔中心举行.

## Context Language Models

{{<cite CLM full>}} 将上下文管理从外部 harness 的固定流程, 变成模型可以主动学习的行为. **把当前上下文镜像为一个文件, 允许模型编辑, 再将修改后的内容同步为下一轮真正输入模型的上下文.** 这改变了智能体的状态更新方式. 作者进一步把这一接口与技能演化、强化学习、推理缓存优化结合起来.

### 历史管理

长任务中的上下文不只是问题与回答, 还包括搜索结果、终端输出、失败尝试、当前计划和其他智能体的进展. 它们的重要性会随任务推进而变化: 原始日志可能已经过时, 某个标识符却必须逐字保留, 一个进度表则应该不断更新而不是反复追加.

既有方法大致可以看成逐步放宽控制权:

| 方式 | 模型可以决定什么 | 仍由框架规定什么 |
| --- | --- | --- |
| 阈值触发的摘要 | 摘要具体写什么 | 何时压缩、压缩范围及替换流程 |
| Self-Compact {{<ref Self-Compact>}} | 何时调用压缩 | 压缩动作的定义与实现 |
| ACM {{<ref ACM>}} | 何时卸载、检索等 | 可选上下文操作及其语义 |
| CLM | 何时编辑、编辑哪里、怎样组织, 乃至自己定义可复用编辑函数 | 文件同步、工具执行与模型服务等运行机制 |

![Teaser](https://arxiv.org/html/2609.37725v1/figures/CLM_Teaser_v8.png)

### ContextBench

如果只在复杂搜索或编码任务上测试, 很难区分失败来自推理能力还是信息丢失. 作者先构造 ContextBench, 尽量减少知识和推理难度, 单独测试保留、更新、卸载与检索.

| 任务 | 输入与操作 | 要考察的能力 |
| --- | --- | --- |
| Needle Retention | 持续输入含关键行与大量填充文本的片段 | 选择性逐字保留, 不把精确信息改写丢失 |
| Sudoku Sketchpad | 用户逐步更新一个 $16\times16$ 棋盘 | 原位更新当前状态, 不保留全部历史版本 |
| KV Store | 批量 SET, 随后执行 24 次 GET 查询 | 卸载大量精确值, 按需取回 |
| Log Triage | 持续输入日志, 随后进行查找与计数 | 保存可检索日志, 将相关结果带回工作上下文 |

这里的 Sudoku 是指的状态维护, 不是让模型解数独. 输入通过连续用户消息进入上下文, 框架不能在模型看到之前就替它卸载或截断. 模型处理完一次操作后, 再请求下一次输入.

作者定义上下文压力为

$$
\rho=\frac{\text{整个任务累计输入的 token 数}}{\text{上下文窗口大小}}.
$$

因此 $\rho$ 可以大于 1. 在 32K 窗口下, $\rho=24$ 表示累计输入约为窗口的 24 倍.

![ContextBench 的四类任务及不同上下文压力下的表现, 原论文 Figure 2](./clm-contextbench.png)

Figure 2 使用 GPT-5.4 与 32K 上下文限制. 摘要会丢失需要逐字保留的内容, 缺乏原位编辑的框架必须反复生成棋盘, 而能写外部文件也不等于能把已经进入上下文的冗余内容及时移除. 图中 CLM 在各压力水平上保持很高的准确率.

### 可编辑上下文

{{% def %}}

令 $c_t$ 为第 $t$ 轮上下文, $\oplus$ 表示拼接. 论文用以下递推概括普通 LM 的 append-only 更新:

$$
c_{t+1}=c_t\oplus f_\theta^{\mathrm{LM}}(c_t).
$$

CLM 将它推广为模型控制的状态转换:

$$
c_{t+1}=f_\theta^{\mathrm{CLM}}(c_t).
$$

其中 $f_\theta^{\mathrm{CLM}}$ 不仅能追加, 也能删除、替换、重排和重构上下文.

{{% /def %}}

{{% algo "CLM 的上下文更新流程" %}}

1. 将当前 live context 镜像为文件, 在系统提示中告诉模型其路径与使用方式.
2. 模型读取当前上下文, 决定继续执行任务还是管理上下文.
3. 若选择编辑, 通过 Bash 等通用工具修改文件, 例如删除已无关的搜索结果、原位更新进度表、将细节存档后保留索引.
4. 框架将文件修改同步到下一轮模型输入. 若没有编辑, 默认继续追加新生成内容.
5. 重复执行, 直到任务结束.

{{% /algo %}}

普通摘要器将上下文替换为一段概述, CLM 则可以保留精确数据, 单独压缩噪声, 维护结构化状态, 或者写一个函数反复执行同类编辑.

在多智能体扩展中, 每个智能体对应一个同步的上下文文件. 框架将多个文件与各自的模型调用关联起来, 并可将子智能体的创建、终止映射到文件生命周期. 文件是统一的状态接口, 真正的执行调度仍由运行时完成.

### 上下文量化

编辑上下文可能破坏 KV cache 的前缀复用. 若旧上下文为 $[A,B,C]$, 修改后为 $[A,B',C]$, 标准前缀缓存通常只能复用 $A$, 即使 $C$ 的文字没变, 也需要重新 prefill.

论文使用 **prefix-reuse FLOPs** 统计整条轨迹的预填充、重新预填充与解码成本. 设第 $t$ 轮输入长度为 $P_t$, 可复用前缀长度为 $R_t$, 生成长度为 $G_t$, 则重新处理的输入长度为 $U_t=P_t-R_t$. 近似为

$$
\begin{aligned}
F_t={}&C_{\mathrm{token}}(U_t+G_t)\\
&+C_{\mathrm{attn}}\left[
\frac12(P_t^2-R_t^2)+G_tP_t+\frac12G_t^2
\right].
\end{aligned}
$$

$C_{\mathrm{token}}$ 汇总每个被处理 token 的 MLP 与投影等线性运算, $C_{\mathrm{attn}}$ 表示全注意力层中一对 query-key 的相关计算成本. 前填充的注意力项来自

$$
\sum_{j=R_t+1}^{P_t}j
=\frac{P_t(P_t+1)-R_t(R_t+1)}2
\approx\frac12(P_t^2-R_t^2).
$$

同理, 生成阶段每个新 token 都关注既有输入和已经生成的 token, 从而得到 $G_tP_t+G_t^2/2$. 对各轮 $F_t$ 求和便得到轨迹成本. 这里忽略边界低阶项.

这一口径让管理策略面临真正的取舍: **编辑早期内容会立即增加重算, 但可能通过减少后续多轮输入获得更大的累计收益.**

### training-free 管理策略

CLM 可以直接接受自然语言策略 $s$:

$$
c_{t+1}=f_\theta^{\mathrm{CLM}}(c_t;s).
$$

例如“达到指定长度时压缩”“在语义子问题结束时压缩”“压缩前先备份”.

进一步, 作者使用提示演化循环, 沿用 GEPA {{<ref GEPA>}} 一类通过轨迹反馈改进文本策略的思路:

$$
s^*=\arg\max_s\mathbb E_{x\sim\mathcal D}
\left[R\bigl(\tau(x;s)\bigr)\right].
$$

其中 $\tau(x;s)$ 是任务 $x$ 在策略 $s$ 下产生的完整轨迹. 每轮在训练样本上运行当前技能, proposer 阅读成功与失败轨迹后产生候选, 在开发集比较准确率与成本, 最后冻结所选技能并在测试集评估. proposer 可以是更强的外部模型, 也可以是执行任务的模型自身.

### 强化学习管理

如果希望模型不依赖每次额外给出的技能文档, 就可以把策略学进权重. 上下文会被反复改写, 一条轨迹不能简单视为同一个输入前缀下不断追加的单一序列.

作者采用 stepwise GRPO {{<ref GRPO>}}: 对同一个任务采样一组完整轨迹, 根据最终结果计算轨迹优势, 然后把它分配到各个模型调用的生成片段. 每段使用当时实际生效的上下文作为条件. 梯度作用于模型生成动作的概率, 这样不再使用 Bash 编辑操作.

由于成功轨迹仍可能有很多无效编辑, 仅用成功与否监督太弱, 但直接奖励编辑次数或删除量又可能鼓励模型删掉重要信息. 作者因此引入 **success-gated efficiency advantage**, 只在成功轨迹之间比较成本.

设组 $g$ 中成功轨迹的集合为 $\mathcal G_g^+$, 第 $i$ 条轨迹的 prefix-reuse FLOPs 为 $C_i$. 当至少有两条成功轨迹时, 定义

$$
\overline C_g=\frac1{|\mathcal G_g^+|}\sum_{k\in\mathcal G_g^+}C_k,
$$

$$
A_i^{\mathrm{eff}}=
\begin{cases}
\operatorname{clip}\left(\dfrac{\overline C_g-C_i}{\overline C_g},-1,1\right),
&i\in\mathcal G_g^+,\\
0,&i\notin\mathcal G_g^+.
\end{cases}
$$

若成功轨迹不足两条, 全组的效率优势均置为 0. 最终优势为

$$
A_i=A_i^{\mathrm{out}}+w_{\mathrm{eff}}A_i^{\mathrm{eff}}.
$$

总之鼓励减少上下文开销.

### Suffix Cache Reuse

CLM 在标准缓存机制下已经可以减少累计计算, 但中间编辑后仍要重算保留的后缀. 作者在 SGLang {{<ref SGLang>}} 上实现 **Suffix Cache Reuse (SCR)**, 进一步复用这些旧状态.

![SCR](https://arxiv.org/html/2609.37725v1/figures/suffix-cache-reuse.png)

仍以 $[A,B,C]\to[A,B',C]$ 为例:

| 机制 | 复用 | 重新计算 |
| --- | --- | --- |
| 标准前缀缓存 | $A$ | $B'$ 和 $C$ |
| SCR | $A$ 以及被保留的 $C$ 的旧 KV 状态 | 新插入的 $B'$ 和新增 token |

具体做法是对比前后两次 prompt, 找到编辑后仍然保留的片段, 优先搬移最长的若干段缓存. 全注意力层中, 需要调整 key 的旋转位置编码, 并将搬移后的缓存放在会话私有区域, 避免污染共享前缀树. 主实验每次最多搬移 $K=6$ 段, 空间不足时退回标准重算.

用 RoPE 作一个简化说明: 如果旧 key 是 $k_p=\mathcal R(p)\tilde k$, 搬到新位置 $p'$ 后, 可将其修正为

$$
k_{p'}=\mathcal R(p')\mathcal R(p)^{-1}k_p.
$$

这修正了位置, **却没有重新计算 $\tilde k$ 所依赖的历史内容**. 后缀 $C$ 的缓存是在看过 $B$ 的情况下生成的, 并不等于它看过 $B'$ 后的缓存, 因而 SCR 是近似复用.

### 实验

零样本比较先不训练模型, 将不同管理机制放到共享的基础框架中. 主要对照包括摘要、RLM、Self-Compact、ACM、Context Folding {{<ref Context-Folding>}} 和 MEM1 {{<ref MEM1>}}, 不同实验使用的对照集合有所区别.

| 实验 | 主要设置 | CLM 与对照 |
| --- | --- | --- |
| BrowseComp-Plus | Qwen3.6-27B, 32K, 100 轮上限 | CLM 准确率相对最强摘要基线提高 11.4%, prefix-reuse FLOPs 减少 21.5% |
| TerminalBench 2.1 | 同一模型与预算 | 准确率与摘要基线相当, 计算量约为其 70% |
| TBLite | 同一模型与预算 | 73.7% 对 67.0%, 计算量约为其 91% |
| EdgeBench-10 | Qwen3.6-27B, 每任务 12 小时 | 44.6 分 / 179 PFLOPs 对摘要的 42.3 分 / 437 PFLOPs |
| Software World | 六仓库、多智能体、约 24 小时 | 下游测试几何平均加速比 1.044 对 1.026, 约为相同计算预算 |

强化学习结果:

| Qwen3.5-9B | 训练前准确率 | 训练后准确率 | PFLOPs / 问题 |
| --- | ---: | ---: | --- |
| Summary | 34.7% | 42.1% | $4.01\to2.19$ |
| CLM | 28.8% | 42.5% | $1.52\to1.34$ |

小模型在未经训练时, CLM 的准确率反而落后于摘要框架. 训练后提高 13.7 个百分点, 同时计算量下降约 12%. 这说明提供自由编辑接口不等于已经具备良好的编辑策略, 参数学习仍然重要.

## Parallel Decoding Distillation

{{<cite PDD full>}} 由 Neta Shaul、Chao Liu、Arash Vahdat 和 Julius Berner 提出. **一次网络前向预测连续多个去噪区间的平均速度, 用这些速度的加权和直接跨过整块区间.** 训练时分别监督各个区间, 推理时又能把多个输出头融合成一个线性层. 以下依据所给 PDF 对应的 2026 年 7 月 arXiv v1.

### 为什么要蒸馏轨迹

扩散模型和流匹配模型生成图像、视频时, 通常需要多次调用大型网络, 从噪声逐步走向样本. 视频的潜变量还包含帧维度, 每次调用的开销尤其高. 少步蒸馏希望将几十乃至上百次网络求值压缩到几次.

论文将已有蒸馏思路分为两类:

| 路线 | 对学生的要求 | 主要取舍 |
| --- | --- | --- |
| 轨迹蒸馏 | 学习教师从初始噪声到样本的演化过程 | 监督较直接, 但大跨度映射难学, 一些方法还需要导数计算 |
| 分布蒸馏 | 让学生生成的分布接近教师分布, 不要求相同噪声对应相同轨迹 | 约束更宽松, 但常引入分布得分估计、交替优化或对抗训练 |

DMD2 {{<ref DMD2>}} 等分布蒸馏方法已经能生成高质量视频, 但作者观察到少步模型可能牺牲多样性与运动幅度: 不同噪声种子得到相似内容, 或生成较静态的视频. PDD 尝试仅用轨迹回归获得高质量的少步生成, 不再额外加入 VSD 或 GAN 损失.

{{% block "NFE 与模式坍缩" %}}

**NFE (Number of Function Evaluations)** 是网络求值次数. 它与数值积分步数未必相等: Midpoint 每步需要两次速度场求值, 常规 classifier-free guidance 也可能在每一步分别计算有条件与无条件输出.

**模式坍缩 (mode collapse)** 指生成分布只覆盖目标分布的较少部分. 同一提示词下, 不同随机种子生成高度相似的图像或视频, 是其一种表现. 运动减少与跨样本多样性下降有关, 但二者不是同一个指标; 高质量评分也不自动意味着多样性得到保留.

{{% /block %}}

### 从瞬时速度到区间平均速度

论文将确定性扩散采样和流匹配统一写成 ODE:

$$
\frac{\mathrm dX_t}{\mathrm dt}=v_t(X_t),\qquad X_0\sim p_0,\qquad t\in[0,1].
$$

这里采用从噪声 $t=0$ 走向数据 $t=1$ 的约定. $X_t$ 是整张图像或整段视频的状态, 实验中通常是 VAE 潜变量, 不是某一个像素. 给定离散网格

$$
0=t_0<t_1<\cdots<t_N=1,\qquad h_k=t_{k+1}-t_k,
$$

记 $X_k:=X_{t_k}$, 定义沿 ODE 轨迹的区间平均速度

$$
u_k(X_k)=\frac1{h_k}\int_{t_k}^{t_{k+1}}v_t(X_t)\,\mathrm dt.
$$

于是精确更新可以写为

$$
X_{k+1}=X_k+h_ku_k(X_k).
$$

这与 Euler 更新的形式相似, 但 $u_k$ 是**沿运动轨迹积分后的平均速度**, 而不是区间起点的瞬时速度 $v_{t_k}(X_k)$. 只要平均速度准确, 这个表达式本身不产生离散误差; 实际误差来自如何近似它.

论文使用两种教师目标:

$$
\widehat u_k^{\mathrm{Euler}}(x)=v_{t_k}(x),
$$

$$
\begin{aligned}
x_{\mathrm{mid}}&=x+\frac{h_k}{2}v_{t_k}(x),\\
\widehat u_k^{\mathrm{Midpoint}}(x)
&=v_{t_k+h_k/2}(x_{\mathrm{mid}}).
\end{aligned}
$$

Midpoint 先估计区间中点状态, 再用中点速度近似区间平均速度. 它需要两次教师速度场求值, 但提供了更准确的局部监督. **这里的 Euler/Midpoint 指训练时如何构造教师目标, 并不意味着学生推理还要调用教师.**

### 一次前向如何预测多个步骤

给定块起点 $X_n$, 考虑后面 $L$ 个区间 $k=n,\ldots,n+L-1$. 在 ODE 解唯一的条件下, 整段轨迹已经由起点确定. 因而可以训练一个并行解码器, 直接预测这段轨迹各区间的平均速度:

$$
\bar u_n^\theta(k\mid X_n)\approx u_k(X_k).
$$

左侧所有输出都只以块起点 $X_n$ 为输入, 不需要先将 $X_k$ 送入网络再预测下一步. 这正是并行发生的位置.

{{% def "块内并行过程" %}}

令 $\bar X_n=X_n$, 学生预测诱导的块内状态为

$$
\bar X_{k+1}=\bar X_k+h_k\bar u_n^\theta(k\mid X_n).
$$

展开递推可得

$$
\bar X_k=X_n+\sum_{j=n}^{k-1}h_j\bar u_n^\theta(j\mid X_n),
$$

特别地, 整块更新为

$$
\boxed{\bar X_{n+L}=X_n+\sum_{k=n}^{n+L-1}h_k\bar u_n^\theta(k\mid X_n).}
$$

{{% /def %}}

虽然第一行看起来仍然是递推, 但右侧各速度已经由一次前向同时给出, 剩下只需加权求和或前缀和运算. 不同块之间仍然串行: 必须获得当前块终点, 才能开始下一次网络调用.

{{% algo "并行解码采样, 对应原文 Algorithm 1" %}}

1. 从标准高斯采样初始状态 $x_0$, 计算各区间长度 $h_k$.
2. 对块起点 $n=0,L,2L,\ldots,N-L$:
   - 调用一次 `student(x_n, t[n])`, 得到并行速度预测 `u`.
   - 取当前块的 `u[n:n+L]` 与 `h[n:n+L]`.
   - 按 $x_{n+L}=x_n+\sum_{k=n}^{n+L-1}h_ku[k]$ 更新状态, 对应伪代码中的 `einsum`.
3. 返回最终状态 $x_N$.

{{% /algo %}}

当 $L$ 整除 $N$ 时, 学生需要 $N/L$ 次网络求值. 例如 $N=128,L=32$, 只需 4 次调用. 这不是同时生成 32 帧视频, 而是同时预测**去噪时间轴上的 32 个区间**; 每个速度本身都具有整段视频潜变量的形状.

### 在学生状态上构造训练目标

若要求每次训练都先生成完整教师轨迹, 成本仍然很高. PDD 的办法是先让学生给出块内预测, 再随机挑一个学生状态, 查询教师在那里应该怎样走.

![PDD 的并行速度预测与学生状态上的教师监督, 原论文 Figure 3](./pdd-training.png)

固定块长时, 随机选起点 $n$ 和块内索引 $k$, 损失为原文式 (11):

$$
\mathcal L_{\mathrm{PD}}(\theta)
=\mathbb E\left[
\left\|\bar u_n^\theta(k\mid X_n)
-u_k\bigl(\operatorname{sg}(\bar X_k)\bigr)\right\|^2
\right].
$$

实现中将 $u_k$ 替换为前面的 Euler 或 Midpoint 近似 $\widehat u_k$. $\operatorname{sg}$ 表示停止梯度: 教师目标整体 `detach`, 不通过教师网络和 $\bar X_k$ 反向传播. 学生仍通过被抽中的速度预测及共享 backbone 接受梯度.

这里的 **on-policy** 是指教师在学生实际预测出来的 $\bar X_k$ 上提供监督, 而非只在预先缓存的教师状态 $X_k$ 上监督. 不过, 有数据版本的块起点仍来自数据插值, 所以应区分“块内采用学生轨迹”与“整段轨迹都由学生产生”.

{{% algo "并行解码损失, 对应原文 Algorithm 2" %}}

1. 选择 $n\in\{0,L_{\min},2L_{\min},\ldots\}$, 从数据样本 $x$ 与高斯噪声 $\epsilon$ 构造 $x_n=(1-t_n)\epsilon+t_nx$.
2. 一次调用学生, 得到各输出头的预测 $u$.
3. 随机选择 $k\in\{n,\ldots,\min(n+L_{\max},N)-1\}$.
4. 用当前学生预测算出 $\bar x_k=x_n+\sum_{j=n}^{k-1}h_ju[j]$; 若 $k=n$, 此和为空, 状态就是块起点.
5. 通过 `runge_kutta(teacher, x_k, t[k], h[k])` 求教师目标 $\widehat u_k(\bar x_k)$.
6. 最小化 `mse_loss(u[k], u_k.detach())`.

{{% /algo %}}

一次损失估计只需要一次学生前向, 以及一次 Euler 或一次 Midpoint 教师步骤, 不必顺序查询块内全部 $L$ 个教师状态. 注意, 若教师速度场使用 CFG, 一次速度场求值内部还可能包含多次网络调用.

{{% block "插值状态与 ODE 轨迹" %}}

流匹配训练中可以用 $(1-t)X_0+tX_1$ 高效采样相应时刻的边缘分布. 这不意味着给定一对噪声和数据后, 教师 ODE 的每条真实轨迹都是连接二者的直线. PDD 的插值仅负责提供块起点; 该起点之后的教师轨迹由速度场决定, 学生也可以在块内学习弯曲的轨迹.

{{% /block %}}

### 零损失为什么对应教师轨迹

{{% thm "PD 损失的轨迹一致性, 原文 Proposition 1" %}}

在目标可实现、PD 损失达到零的理想条件下, 若监督使用精确区间平均速度 $u_k$, 则从相同块起点出发, 学生的块内状态与教师轨迹一致. 相应结论在训练采样分布下几乎处处成立.

{{% prf %}}

平方误差非负, 且每个块内索引都以正概率被采样. 零期望损失意味着

$$
\bar u_n^{\theta^*}(k\mid X_n)=u_k(\bar X_k).
$$

将其代入学生更新:

$$
\bar X_{k+1}=\bar X_k+h_ku_k(\bar X_k).
$$

起点满足 $\bar X_n=X_n$. 若归纳假设 $\bar X_k=X_k$ 成立, 则

$$
\bar X_{k+1}=X_k+h_ku_k(X_k)=X_{k+1}.
$$

因此块内状态逐一一致, 学生预测也就等于教师轨迹上的区间平均速度.

{{% /thm %}}

这个证明解释了为什么可以在学生状态上监督: **局部更新完全正确时, 学生状态也会归纳地变成教师状态.** 若实际监督是 Euler/Midpoint 近似, 零损失对应的是该数值求解器的离散轨迹, 与连续教师 ODE 之间仍有积分误差. 有限容量、非零训练损失下的误差积累, 并没有被这个命题消除.

### 无数据训练与可变步数

Qwen-Image、Wan2.1 和 LTX-2.3 使用无数据版本, 不再依赖真实图像或视频构造块起点. 附录 Algorithm 3 将采样与训练交替进行:

{{% algo "无数据训练, 对应原文 Algorithm 3" %}}

1. 保留上一轮的状态 $x_n$ 和时间索引 $n$; 走到 $N$ 后, 重置为高斯噪声和 $n=0$.
2. 与 Algorithm 2 相同, 预测块内速度、抽取 $k$, 构造学生状态并计算 PD 损失.
3. 复用本次预测推进 $L_{\min}$ 个区间:
   $$
   x_{n+L_{\min}}=x_n+\sum_{j=n}^{n+L_{\min}-1}h_ju[j].
   $$
4. 返回损失、停止梯度后的新状态及新索引, 供外层优化与下一轮调用使用.

{{% /algo %}}

这样不需要跨整条采样轨迹反向传播, 也不需要离线生成一套完整教师样本. 但 **data-free 不等于没有任何数据输入**: 条件生成仍使用文本提示集, 也需要预训练教师和对应 VAE. 例如 Wan 使用 ViMix-14M 的提示词, LTX 还使用包含音频描述的提示词.

可变步数通过 $L_{\min}$ 与 $L_{\max}$ 控制. 训练覆盖多个起点和不同跨度内的速度输出, 推理时可以选择不同块长, 从而改变 $N/L$. 文生图和 Wan 实验支持 2、4、8 NFE, LTX 支持 4、8 NFE. 这是在固定时间网格与训练覆盖范围内切换预算, 并不是任意连续终点的无条件泛化保证.

### 多头结构为何不增加推理主干开销

设教师由 backbone 与最终线性层构成:

$$
v_t(x)=WH_t(x).
$$

PDD 保留相同的 backbone 结构, 将最终线性层复制为 $N$ 个可学习输出头, 并用教师权重初始化:

$$
\bar u_n^\theta(k\mid x_n)=W_k^\theta H_{t_n}^\theta(x_n).
$$

不是复制 $N$ 个完整模型. 各头共享一次 backbone 计算, 每个头对应全局网格上的一个区间索引; backbone 与输出头都可以更新. 使用 $N$ 而非固定 $L$ 个头, 也使同一个模型能够选取不同长度的块, 不必额外输入一个终点时间.

![教师、训练时并行输出头与推理时融合输出头, 原论文 Figure 4](./pdd-architecture.png)

生成时只需要整块位移, 无需保留每个中间状态. 利用线性性:

$$
\begin{aligned}
\bar X_{n+L}
&=X_n+\sum_{k=n}^{n+L-1}h_kW_k^\theta H_{t_n}^\theta(X_n)\\
&=X_n+(t_{n+L}-t_n)W_{n:n+L}^\theta H_{t_n}^\theta(X_n),\\
W_{n:n+L}^\theta
&=\sum_{k=n}^{n+L-1}\frac{h_k}{t_{n+L}-t_n}W_k^\theta.
\end{aligned}
$$

因此可以预先按区间长度加权融合各输出头. 等距网格时是简单平均, 非等距网格则必须保留权重. 若线性层包含 bias, bias 也作同样的加权组合.

**训练时保留多个头以监督局部速度, 推理时每块只执行一个融合头.** 融合相对于已训练的多头加权和是代数上等价的; 蒸馏模型相对于教师则仍然是近似. 推理不再承担扩大输出层的计算, 但模型仍需保存对应块的融合权重, 不能将其理解为所有额外参数都消失.

### 与 Flow Map、Pi-Flow 的关系

Flow map 描述的是从时刻 $t$ 的状态到时刻 $s$ 的映射. 写成平均速度形式:

$$
\Phi_{t,s}(x)=x+(s-t)u_{t,s}(x),\qquad
u_{t,s}(x)=\frac1{s-t}\int_t^s v_r(X_r)\,\mathrm dr.
$$

MeanFlow {{<ref MeanFlow>}} 等方法直接学习区间平均速度. 附录 C 进一步将 PDD 与 Lagrangian flow map {{<ref Lagrangian-Flow-Maps>}} 联系起来: 沿正确轨迹, 位移对终点时间的导数应该等于该终点处的瞬时速度,

$$
\frac{\partial}{\partial s}\left[(s-t)u_{t,s}(x)\right]
=v_s\left(x+(s-t)u_{t,s}(x)\right).
$$

Lagrangian 目标回归这类**位移导数**; PDD 则将区间拆开, 回归各小区间的**积分平均速度**, 再借共享 backbone 与线性头融合表示整个区间. 这绕开了显式求导或有限差分近似所需的额外计算. 将导数关系积分可以看出两者的联系, 但不能因此认为二者的平方损失或优化过程完全相同.

{{% block "JVP 是什么" %}}

JVP 是 Jacobian-vector product, 即 $J_f(x)v$. 它计算函数沿方向 $v$ 的变化率, 无需显式构造完整 Jacobian. 对依赖时间与状态的网络, 沿轨迹求导常产生 $\partial_t f+J_xf\,v_t$ 这样的项. JVP 虽然比完整 Jacobian 便宜, 但在大型视频网络中仍会增加计算和实现负担. PDD 只回归数值积分给出的教师目标, 不需要这类导数监督.

{{% /block %}}

Pi-Flow {{<ref Pi-Flow>}} 同样利用“轨迹由起点确定”, 但通过额外的小型策略头执行区间内积分. PDD 则用多个线性头并行预测离散区间的平均速度.

| 比较项 | 论文讨论的连续 Flow Map 方法 | Pi-Flow | PDD |
| --- | --- | --- | --- |
| 推理步数 | 可变 | 固定 | 网格与训练范围内可变 |
| 训练中的 JVP / 有限差分 | 需要 | 不需要 | 不需要 |
| 输出结构 | 平均速度映射的线性输出头 | Gaussian mixture 策略头 | 多线性头, 推理时融合 |
| PDD 强调的区别 | 直接学习连续时间区间映射 | 蒸馏瞬时速度与策略积分 | 蒸馏数值近似的区间平均速度 |

### 实验

ImageNet 使用真实数据训练; Qwen-Image、Wan 和 LTX 使用无数据训练. 图像与视频任务通常取 Euler 网格 $N=256$、Midpoint 网格 $N=128$, 并使用非均匀时间变换. 为匹配教师求值预算, Euler 版本通常在每块抽取两个区间累积损失, 与 Midpoint 单区间的两次速度场求值比较; LTX 因成本更高, 只使用单区间 Euler 目标.

**Qwen-Image.** 下表取原文 Tables 3、4 的 4 NFE 结果, 教师作为多步参照:

| 方法 | NFE | OneIG-EN ↑ | DPG-Bench ↑ | GenEval ↑ | OneIG diversity ↑ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 教师 Euler | $50\times2$ | 0.537 | 88.30 | 0.86 | 0.200 |
| DMD2 / Lightning-step4-v2 | 4 | 0.524 | 88.25 | 0.85 | 0.095 |
| Pi-Flow | 4 | 0.533 | 88.11 | 0.85 | 0.182 |
| PDD-Euler | 4 | 0.535 | 88.45 | 0.86 | 0.192 |
| PDD-Midpoint | 4 | 0.538 | 88.66 | 0.86 | 0.174 |

Midpoint 的综合质量指标较好, 但多样性不如 PDD-Euler, 也没有完全恢复教师水平. DMD2 在 HPSv2 与 PickScore 人类偏好代理指标上仍领先 PDD. 因而更准确的结论是 PDD 改善了质量与多样性的取舍, 而不是每一项指标都最好.

**Wan2.1.** 所有下列学生均为 4 NFE. 多样性用每个提示词生成 5 个视频后的平均两两特征距离衡量; 这里只摘录 V-JEPA 2 的 cosine distance, 原文 Table 5 还报告 L2 与 VideoMAE V2 指标.

| 模型 | 方法 | VBench overall ↑ | Quality ↑ | Semantic ↑ | 多样性 ↑ |
| --- | --- | ---: | ---: | ---: | ---: |
| 1.3B | DMD2 | 84.69 | 86.14 | 78.87 | 0.0833 |
| 1.3B | PDD-Midpoint | 84.94 | 86.45 | 78.91 | 0.1032 |
| 14B | AnyFlow {{<ref AnyFlow>}} | 84.95 | 85.70 | 81.92 | 0.0786 |
| 14B | DMD2 | 84.40 | 85.16 | 81.34 | 0.0568 |
| 14B | PDD-short | 84.92 | 85.71 | 81.77 | 0.0791 |
| 14B | PDD-long | 84.69 | 85.69 | 80.71 | 0.0846 |

1.3B 上 PDD 的总体质量和多样性较好; 14B 上 short checkpoint 的 VBench 总分略低于 AnyFlow. short 与 long 分别选择训练约 200 与 3,000 次迭代的 checkpoint: 后者多样性和运动幅度增加, 总分却下降. 这也说明单个综合分数未必充分反映生成视频的运动表现.

**LTX-2.3.** 作者将方法扩展到 22B 音视频模型, 分别对音频和视频潜变量计算 PD 损失再平均. 约 250 次训练迭代后, 用 8 NFE 生成约 720p、10 秒且带音频的视频; 教师参照使用 $4\times30$ NFE, 其中包含多种 guidance 的调用. 这部分主要给出与教师及官方 8 步蒸馏模型的定性对比, 不能把它当成具有完整量化评测的全面胜出结论.

**单步极限.** ImageNet-256 上, PDD-Midpoint 的 1 NFE FID 为 2.69, 好于 Pi-Flow 的 2.85, 但明显不及 FreeFlow {{<ref FreeFlow>}} 的 1.45. PDD 的优势更集中在统一支持多个 NFE 预算、训练目标简洁, 以及大规模视频上的少步质量与多样性, 而不是单步生成的所有指标.

### 核心理解

PDD 最有意思的地方是**训练参数化与推理参数化可以不同**: 训练时将一个大跨度平均速度拆成多个局部速度输出, 获得廉价而具体的教师监督; 推理时利用共享特征和线性性, 又将这些输出合并成一次大跨度更新.

它仍然是一种近似蒸馏, 没有推理时的教师验证或接受-拒绝步骤, 因而不同于保证目标分布不变的 speculative decoding. 论文提到的自适应块长、验证器选择跨度、向离散自回归模型推广, 都是后续方向, 不是已经实现的算法组成部分. 同样, NFE 从 100 降到 4 说明网络调用预算减少, 不应直接写成端到端延迟精确加速 25 倍.

## OSReward

{{<cite OSReward full>}} 讨论 GUI Agent. 不过其不是研究 Agent 本身, 而是**判断智能体是否完成任务的裁判**. 作者先构建人工 gold 基准 OSReward, 系统比较 VLM 裁判的可靠性, 再根据暴露出的偏差构造训练数据, 得到开放奖励模型 OS-Shepherd.

### GUI 执行评估

Computer-Using Agent (CUA) 的执行轨迹包含界面截图、动作和推理记录. 评估、轨迹筛选和强化学习都需要知道这次执行是否成功. 常见的验证方式各有约束:

| 验证方式 | 优点 | 难以扩展的地方 |
| --- | --- | --- |
| 人工编写 verifier | 可以直接检查文件、数据库或应用状态 | 通常逐任务编写; 对开放式目标和无法重放的历史轨迹不适用 |
| 人工审阅 | 可以综合任务意图与完整执行过程 | 长轨迹昂贵, 标注者也会分歧 |
| VLM-as-a-Judge | 用统一输入判断不同平台和任务 | 可能相信智能体的成功声明, 没有核实环境证据 |

### 构建人工 gold label

OSReward 自建 Web、Windows、Ubuntu 与 Android 环境. 桌面与移动端预置真实文件、应用数据库、账号状态及干扰内容; Web 主要使用实时网站, 另有用于登录任务的本地镜像. 执行模式同时覆盖纯 GUI 与 GUI+CLI, 最长轨迹可达 100 步.

![OSReward 标注](https://arxiv.org/html/2607.28609v2/review-process.png)

后续经过预过滤执行故障、三人独立标注、资深复审、困难集再验证四个步骤完成. 全流程约消耗 800 人时.

### Hard & Multi 子集

| 集合 | 规模与构成 | 主要用途 |
| --- | --- | --- |
| OSReward | 1,019 条, 440 成功 / 579 失败 | 跨平台的总体判断能力 |
| OSReward-Hard | 284 条, 约 30% 成功 / 70% 失败 | 诊断“看起来完成了, 实际没完成”等难例 |
| OSReward-Multi | 440 条成功轨迹上的附加评分 | 在完成任务之后, 判断意图一致性与效率 |

Hard 和 Multi 都是全集的子集. Hard 主要来自人工曾有分歧并再次确认的轨迹, 还刻意提高失败比例, 因而是诊断性压力测试.

失败轨迹还带有多标签错误类型:

| 错误类型 | 含义 | 在失败轨迹中的占比 |
| --- | --- | ---: |
| 规划与推理 | 任务分解错误、知识缺失、提前结束、重复循环 | 86% |
| 动作 | 意图和目标正确, 但坐标、按键或指令执行错误 | 34% |
| 记忆 | 遗忘、误用或未更新先前获得的信息 | 25% |
| 感知 | 误读文本、漏看报错、虚构界面元素等 | 20% |

### 评估协议

主实验比较 27 个通用 VLM 裁判. 令真实标签 $y=1$ 表示成功, $y=0$ 表示失败, 裁判输出 $\hat y$. 称 FN 为过度拒绝, FP 为过度接受, 即 false success. 如下给出成功召回率和失败召回率:

$$
\mathrm{sRec}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FN}},\qquad
\mathrm{fRec}=\frac{\mathrm{TN}}{\mathrm{TN}+\mathrm{FP}},
$$

若每个样本都得到有效判定, 记成功比例为 $\pi$, 则

$$
\mathrm{Acc}=\pi\,\mathrm{sRec}+(1-\pi)\,\mathrm{fRec}.
$$

![各个模型的召回率](https://arxiv.org/html/2607.28609v2/S0_combined_judge_bias_zeta.png)

经过实验, 裁判通常过于宽松. 很多模型有相似的**宽松偏差 (leniency bias)**: 成功样本几乎全收, 失败样本也经常放过. 例如 Qwen3-VL-30B 在 Hard 上的失败召回率只有 1.5%, 已接近“全部判成功”. GPT-5.2 则是抓住更多失败, 代价是拒绝很多真实成功.

汇总误判后, 过度接受约为过度拒绝的三倍. 原文还将裁判错误细分为六类:

### OS-Shepherd-100K

OSReward 是人工标注的测试集, 而 OS-Shepherd-100K 是另行构建、由模型标注的训练集.

训练轨迹来自自采集环境与 OpenCUA {{<ref OpenCUA>}}、OpenMobile {{<ref OpenMobile>}}、ScaleCUA {{<ref ScaleCUA>}} 等开放来源, 并使用 OS-Genesis {{<ref OS-Genesis>}} 的逆向任务合成扩展部分指令. 与基准不同, 训练时也纳入 GPT 家族执行轨迹, 以及来自 OpenCUA 的 macOS 数据; **OSReward 测试集本身不覆盖 macOS**.

### 模型微调

OS-Shepherd 基于 Qwen3.5-9B 与 Qwen3.5-35B-A3B, 使用相同数据和两阶段流程.

1. 用多个强裁判标注训练轨迹, 保留高一致性标签及与标签一致的理由.
2. 在约 96.6K 条轨迹-回答配对上做 SFT, 建立基本判断能力.
3. 重采样 SFT 裁判, 挖掘可纠正的误判, 重点覆盖被误判成功的失败轨迹.
4. 将约 3.1K 条样本分为 2.9K 训练与 0.2K 验证; 每个输入采样 8 条裁判回答, 用 GRPO 更新.
5. 根据验证表现选择最终 checkpoint, 在独立人工金标与外部基准上评价.

奖励是将当前裁判输出与已经筛选好的共识标签比较. 记输出为 $o$, 标签为 $y^*$, 将附录的规则写成

$$
r(o,y^*)=
\begin{cases}
1.0,&\text{格式正确且判决与 }y^*\text{ 一致},\\
0.1,&\text{格式正确但判决错误},\\
0.0,&\text{格式不符合要求}.
\end{cases}
$$

![从基础模型到 SFT、SFT+RL 的严格程度变化](./osreward-debiasing.png)

Figure 14 的横轴是失败召回率, 纵轴是成功召回率. 基础模型处在左上角, 倾向几乎全部接受; 训练后向右下方、接近对角线移动. 纠偏并非两类 recall 同时提高, 而是愿意拒绝更多失败, 同时付出少量或明显的成功召回损失.

### 训练结果与跨基准泛化

35B 在 Hard 上略强, 全集却没有超过 9B. 这里主要看一下其与商业模型对比:

| 裁判 | 估算费用 / 美元 | 全集 Acc | Hard Acc |
| --- | ---: | ---: | ---: |
| Claude-Opus-4-8 | 86.04 | 89.7% | 69.7% |
| GPT-5.5 | 45.44 | 89.5% | 67.3% |
| GPT-5-mini | 2.17 | 86.1% | 56.3% |
| OS-Shepherd-9B | 1.36 | 86.1% | 60.2% |

作者进一步在 OSWorld {{<ref OSWorld>}}、WebArena {{<ref WebArena>}} 与 AndroidWorld {{<ref AndroidWorld>}} 的匹配子集上比较裁判. 这些任务和轨迹未进入 OS-Shepherd 训练, 也不属于 OSReward 测试集. 训练后的模型在三个基准上都明显改善. OS-Shepherd-9B 的失败召回率都明显高于原模型, 表明捕捉失败的能力可以迁移.
