---
title: 论文阅读 - Computer-Using Agent
description: "显然，玩电脑不只是需要点屏幕"
date: 2026-11-30
slug: paper-reading/cua
categories:
    - 论文
    - 计算机
tags:
    - Agent
    - GUI
    - RL
materials:
    - text: "EvoCUA: Evolving Computer Use Agents via Learning from Scalable Synthetic Experience"
      url: https://arxiv.org/abs/2601.15876v2
      alias: EvoCUA
    - text: "SCALECUA: Scaling Computer Use Agents with Verifiable Task Synthesis and Efficient Online RL"
      url: https://arxiv.org/abs/2607.11185
      alias: SCALECUA
    - text: "SCALECUA 官方代码"
      url: https://github.com/THUDM/SCALE-CUA
      alias: SCALECUA-Code
references:
    - author: "Wang et al., 2025"
      text: "Wang, X., Wang, B., Lu, D., Yang, J., Xie, T., Wang, J., Deng, J., Guo, X., Xu, Y., Wu, C. H., et al. OpenCUA: Open Foundations for Computer-Use Agents. Advances in Neural Information Processing Systems, 2025."
      alias: OpenCUA
    - author: "Xie et al., 2024"
      text: "Xie, T., Zhang, D., Chen, J., Li, X., Zhao, S., Cao, R., Hua, T. J., Cheng, Z., Shin, D., Lei, F., et al. OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments. Advances in Neural Information Processing Systems, 2024."
      alias: OSWorld
    - author: "Lai et al., 2024"
      text: "Lai, X., Tian, Z., Chen, Y., Yang, S., Peng, X., and Jia, J. Step-DPO: Step-Wise Preference Optimization for Long-Chain Reasoning of LLMs. arXiv:2406.18629, 2024."
      alias: Step-DPO
    - author: "Shao et al., 2024"
      text: "Shao, Z., Wang, P., Zhu, Q., Xu, R., Song, J., Bi, X., Zhang, H., Zhang, M., Li, Y. K., Wu, Y., et al. DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models. arXiv:2402.03300, 2024."
      alias: GRPO
    - author: "Yu et al., 2025"
      text: "Yu, Q., Zhang, Z., Zhu, R., Yuan, Y., Zuo, X., Yue, Y., Dai, W., Fan, T., Liu, G., Liu, L., et al. DAPO: An Open-Source LLM Reinforcement Learning System at Scale. arXiv:2503.14476, 2025."
      alias: DAPO
    - author: "Zhang et al., 2025"
      text: "Zhang, H., Liu, X., Lv, B., Sun, X., Jing, B., Iong, I. L., Hou, Z., Qi, Z., Lai, H., Xu, Y., et al. AgentRL: Scaling Agentic Reinforcement Learning with a Multi-Turn, Multi-Task Framework. arXiv:2510.04206, 2025."
      alias: AgentRL
    - author: "Sun et al., 2025"
      text: "Sun, Q., Liu, Z., Ma, C., Ding, Z., Xu, F., Yin, Z., Zhao, H., Wu, Z., Cheng, K., Liu, Z., et al. ScienceBoard: Evaluating Multimodal Autonomous Agents in Realistic Scientific Workflows. arXiv:2505.19897, 2025."
      alias: ScienceBoard
    - author: "Lai et al., 2025"
      text: "Lai, H., Liu, X., Zhao, Y., Xu, H., Zhang, H., Jing, B., Ren, Y., Yao, S., Dong, Y., and Tang, J. ComputerRL: Scaling End-to-End Online Reinforcement Learning for Computer Use Agents. arXiv:2508.14040, 2025."
      alias: ComputerRL
---

CUA (Computer-Using Agent) 指通过计算机界面执行用户任务的智能体.

## EvoCUA

{{<cite EvoCUA full>}} 是美团与复旦等团队提出的原生计算机使用智能体. 核心是将**任务与验证器合成、大规模环境执行、成功经验学习和失败步骤纠正**连接成迭代流程.

### 从静态数据到交互经验

静态模仿数据告诉模型“别人当时怎样做”, 但很难覆盖自己执行时遇到的错误状态、界面变化和长程依赖. EvoCUA 希望让当前策略实际尝试任务, 用环境结果筛选经验, 再用更新后的策略重新采集.

| 环节 | 问题 | EvoCUA 的设计 |
| --- | --- | --- |
| 任务生成 | 文本上合理的任务未必可执行, 成功标准可能含糊 | 同时生成任务、资源、标准结果与可执行验证器 |
| 经验采集 | 桌面环境慢、异构、易受输入与渲染故障影响 | 异步调度、隔离沙箱和经过校准的系统镜像 |
| 策略更新 | 成功轨迹有冗余, 失败轨迹有大量无效行为 | 成功轨迹去噪后 RFT, 失败轨迹定位关键分叉后 DPO |

### 形式化

完整系统状态 $s_t$ 包括应用、文件、配置等, 智能体只能通过截图 $o_t=\mathrm{Render}(s_t)$ 观察它. 同一张截图可能对应不同的隐藏状态, 例如文档是否已保存, 因而论文将任务建模为部分可观测决策过程.

给定用户指令 $g$、历史 $h_t$ 和当前截图, 策略先生成推理文本 $z_t$, 再生成动作 $a_t$:

$$
\pi_\theta(z_t,a_t\mid h_t,o_t)
=\pi_\theta(z_t\mid h_t,o_t)
\pi_\theta(a_t\mid h_t,o_t,z_t).
$$

动作包括鼠标、键盘以及 `wait`、`terminate` 等控制操作. 环境只根据实际动作转移, 推理文本则作为策略的内部决策上下文. 实现保留最近五步的完整多模态信息, 更早历史压缩为文本语义动作.

每个合成任务配有可执行验证器 $V_g$, 在终止状态给出稀疏奖励:

$$
\mathcal R_{\mathrm{syn}}(s_T;g)
=\mathbf 1\{V_g(s_T)=\mathrm{True}\}.
$$

论文将整体目标写为

$$
J(\theta)=\mathbb E_{(g,V_g)\sim\mathcal T_{\mathrm{syn}}(\cdot\mid\pi_{\mathrm{old}})}
\mathbb E_{\tau\sim\pi_\theta(\cdot\mid g)}
[\mathcal R_{\mathrm{syn}}(s_T;g)].
$$

外层是根据旧策略能力调整的任务分布, 内层是在任务上的执行成功率.

### 任务合成与 rollout

合成引擎分为三个阶段.

1. **构建结构化任务空间.** 将应用任务分解为可组合的原子能力, 例如电子表格中的公式操作、排序与图表生成, 再结合用户角色与资源形成场景. 资源同时包含可参数化生成的文档、表格, 以及来自公开网络的图片、音频和复杂文件.
2. **双流生成任务与验证逻辑.** 一个 VLM task architect 根据场景生成指令 $g$, 同时生成标准结果 GT 和验证代码 $V_g$. 生成的代码立即在沙箱中运行, 将输出文件、语法错误、API 不匹配等反馈交还模型, 多轮修复后形成标准任务配置.
3. **检查任务质量与数据泄漏.** 参考智能体执行任务, 配置或执行异常退回修复; 对能够完成 rollout 的任务, 比较奖励模型与程序 evaluator 的通过率, 按任务领域人工抽查差异较大的部分.

系统把环境定义与运行实例分开: tool 封装版本化镜像和交互 API. 计算机环境采用 Docker 内运行 QEMU-KVM 虚拟机的结构, 以容器接入调度、以虚拟机提供系统隔离. 作者报告这支持十万以上并发沙箱的容量.

![可扩展 rollout 架构](https://arxiv.org/html/2601.15876v2/figs/evocua_infra.png)

### RFT

Rejection Sampling Fine-Tuning (RFT) 的主体是反复尝试任务, 保留高质量成功轨迹做监督微调.

采样预算不是所有任务统一分配. 论文定义预算序列 $\mathcal K=\{k_1,\ldots,k_n\}$ 与递减阈值 $\{\tau_1,\ldots,\tau_n\}$:

$$
i^*=\min\{i:\mathrm{SR}(k_i)\geq\tau_i\},\qquad K^*=k_{i^*}.
$$

直观上, 已经稳定做对的任务尽早停止增加 rollout, 把计算留给时而成功、时而失败的能力边界任务.

### DPO

成功轨迹与失败轨迹通常走到不同界面. 若直接将整条成功路径作为 chosen、整条失败路径作为 rejected, 模型可能被迫比较不同状态下不可替换的动作. EvoCUA 因此借鉴步骤级偏好优化 {{<ref Step-DPO>}}, 寻找状态仍功能等价、动作却开始走错的关键分叉点 $t^*$.

![动作纠正与错误后的反思恢复, 原论文 Figure 5](https://arxiv.org/html/2601.15876v2/figs/evocua_dpo.png)

两类偏好分别解决不同问题:

| 类型 | 条件状态 | chosen | rejected |
| --- | --- | --- | --- |
| 动作纠正 | 出错前的 $t^*$ | 正确推理与动作 | 导致偏离的动作及其推理 |
| 反思恢复 | 出错后的 $t^*+1$ | 识别异常, 形成恢复计划 | 无视异常继续执行 |

令上下文 $c=(h_t,o_t)$, chosen/rejected 的推理-动作输出分别为 $y_w,y_l$, 定义相对参考策略的对数概率增量:

$$
\Delta_\theta(y;c)=\log\frac{\pi_\theta(y\mid c)}{\pi_{\mathrm{ref}}(y\mid c)}.
$$

原文式 (2) 可写为

$$
\mathcal L_{\mathrm{DPO}}=-\mathbb E\log\sigma\left(
\beta[\Delta_\theta(y_w;c)-\Delta_\theta(y_l;c)]\right).
$$

### 实验结果

主表评估 OSWorld-Verified {{<ref OSWorld>}} 的 Pass@1.

| 模型 | 最大步数 | 成功率 |
| --- | ---: | ---: |
| Qwen3-VL-8B-Thinking | 100 | 30.6% |
| Qwen3-VL-32B-Thinking | 100 | 41.0% |
| OpenCUA-72B {{<ref OpenCUA>}} | 100 | 45.0% |
| UI-TARS-2-2509 | 100 | 53.1% |
| Claude-4.5-Sonnet | 50 | 58.1% |
| EvoCUA-8B | 50 | 46.1% |
| EvoCUA-32B | 50 | 56.7% |

可以看到在开源模型达到 SOTA.

## SCALECUA

{{<cite SCALECUA full>}} 是清华与 Z.AI 团队提出的在线 RL 框架, 围绕**可验证任务上的在线 GRPO**展开. 三个模块分别解决任务、采样和训练吞吐问题:

### VeriGen: 生成任务与判分条件

一个可训练任务不只是自然语言指令, 还包括环境初始化、资源、目标状态及可执行判分逻辑. 验证器通过文件、浏览器状态或 Python 检查判断结果, 避免在每次 RL rollout 后都依赖人工或 VLM 自由评分.

共享的 Docker interaction probe 对外提供截图、accessibility tree 与动作接口, 让 100 多个生成 worker 对接 100 多个环境, 而不必让每个 worker 直接进入容器.

框架先在初始合成任务池上训练, 再收集模型轨迹与逐任务通过率, 用 trajectory-guided synthesis 精炼任务池, 最后在新任务池上进行在线 RL:

- 对于失败任务, VeriGen 检查动作和环境反馈, 找到较早的偏离点, 将原任务拆成更容易的子目标.
- 对于成功任务, 则在同一应用内聚类语义相近的任务, 把目标和验证条件串接成更难的多目标任务, 让已掌握的技能成为下一轮任务的组成部分.

### Frontier Sampling: rollout 采样

GRPO {{<ref GRPO>}} 对同一任务采样多条轨迹, 根据组内奖励差异构造优势. 对二元结果奖励而言, 若八次全部成功或全部失败, 组内就没有结果差异可学. 均匀抽样因此可能把大量环境交互耗在过易或过难的任务上.

采样器为每个任务维护成功率的指数移动平均:

$$
\hat p_i\leftarrow(1-\alpha)\hat p_i+
\alpha\frac1n\sum_{j=1}^n\mathbf1[r_{i,j}=1].
$$

再根据与目标成功率 $\mu$ 的距离分配高斯权重:

$$
w_i=\exp\left[-\frac{(\hat p_i-\mu)^2}{2\sigma^2}\right].
$$

$\mu=0.5$ 表示优先关注“有时能做对”的任务; $\sigma$ 控制能力边界带宽, 越小越集中. EMA 避免一次偶然失败就大幅改变抽样优先级.

### Visual Context Segmentation: 在整条和单步之间分段

多轮 GUI 训练有两种直接做法. 保留整条轨迹的所有截图, 样本少但视觉 token 很多; 每个交互步骤独立训练, 上下文较短但重复历史且样本数膨胀. SCALECUA 在视觉上下文被裁剪时建立新的训练段.

设 batch 含 $n$ 条轨迹, 平均每条 $T$ 轮, $K$ 为视觉窗口参数:

| 打包方式 | 训练样本数 | 主要压力 |
| --- | --- | --- |
| 整条轨迹 | $O(n)$ | 累积截图导致 rollout 和长序列训练昂贵 |
| 每步一个样本 | $O(nT)$ | 大量样本与重复上下文增加更新成本 |
| 视觉分段 | 通常 $O(nT/K)$ | 在视觉 token 和样本数量之间取舍 |

最后一个复杂度使用了裁剪步长 $\Delta\approx K$ 的设置; 更一般地, 分段频率由 $\Delta$ 控制. 初始段和短轨迹还存在常数项, 不能将 $T/K<1$ 理解为不足一个训练样本.

![视觉上下文分段与可训练 token 掩码, 原论文 Figure 3](./scalecua-visual-segmentation.png)

### Token-ID stream 与 loss mask

一次 rollout 同时维护两种记录: 可编辑的对话历史 $H$, 以及增量累积的 `(ids, mask, logp)` token 流. 其中 `logp` 是采样时策略对生成 token 的对数概率, 用于之后的策略概率比计算.

{{% algo "视觉分段, 对应正文 Algorithm 1 与附录 Algorithm 2" %}}

1. 初始指令和上下文 tokenize, loss mask 设为 0.
2. 策略生成当前回答与动作, 直接追加生成 token 及其 rollout log-probability, mask 设为 1.
3. 执行动作, 获取带截图的观察, 更新截图计数.
4. 未达到裁剪条件时, 追加观察对应的 token 差分, mask 设为 0.
5. 若截图计数超过 $K+\Delta$, 保存当前训练段, 删除历史中最旧的 $\Delta$ 张图片, 保留文本历史; 重新 tokenize 剩余历史, 全部 mask 重置为 0, 开始新段.
6. 轨迹结束时保存最后一段. 同一次 rollout 的所有段共享该轨迹的奖励与组相对优势.

{{% /algo %}}

原文正文描述与伪代码对阈值的“达到/超过”有一轮边界差异; 以上遵循伪代码的 $n_{\mathrm{img}}>K+\Delta$. 因而 $K=5$ 不是任何时刻最多只能看到五张截图, 而是配合缓冲区和批量删除的窗口参数.

最关键的是**旧回答在新段中只作为上下文, 不再重复计算 loss**. 例如某条回答已在第一段得到训练, 第二段保留它的文字来维持连贯性, 但将其 mask 置零; 只有后来新生成的回答参与第二段更新.

增量保留原始生成 token, 也避免整段重新 tokenize 后 BPE 边界变化, 导致训练 token 与 rollout log-probability 错位. 剪裁后可以重新 tokenize 旧上下文, 因为这些 token 已不承担本段的策略损失. `logp=0` 在此是被 mask 掉的占位, 不是断言旧 token 的概率为 1.

分段没有赋予每一步独立的正确性标签: **所有段仍共享最终轨迹奖励**, 它主要解决输入条件、重复训练和吞吐问题, 不等于已经完成细粒度信用分配.

### 在线 RL 的组合

训练框架基于 AgentRL {{<ref AgentRL>}}, rollout 使用 vLLM, 参数训练使用 Megatron-LM. 基础优化是 GRPO, 加入 DAPO {{<ref DAPO>}} 风格的非对称裁剪和参考策略 KL 正则.

令任务 $i$ 的第 $j$ 条轨迹优势为 $\hat A_{i,j}$, 其分段集合为 $\mathcal S_{i,j}$, token 概率比为

$$
\rho_t(\theta)=\frac{\pi_\theta(a_t\mid x_{<t})}
{\pi_{\mathrm{rollout}}(a_t\mid x_{<t})}.
$$

对每个可训练 token, 使用裁剪项

$$
\ell_t=\min\left[
\rho_t\hat A_{i,j},
\operatorname{clip}(\rho_t,1-\epsilon_l,1+\epsilon_h)\hat A_{i,j}
\right].
$$

整体最小化各段中 mask 为 1 的 $-\ell_t$ 之和并加 KL 惩罚. 参数取 $\epsilon_l=0.2,\epsilon_h=0.28$, KL 系数 $10^{-4}$. 视觉塔冻结, 只更新语言模型; 学习率 $3\times10^{-6}$, 每任务 8 条 rollout, 温度 0.8, 最多 50 轮交互, 超时未结束额外惩罚为 $-0.2$.

主要 OSWorld 配置为 64 张 H800、32 个任务一批、600 个并发环境, $K=5,\Delta=5$. ScienceBoard {{<ref ScienceBoard>}} 的生产配置则为 16 个任务一批、300 个并发环境、$K=8$. 这些是训练资源, 不能将峰值并发数直接当作单个任务的推理预算.

### 实验: 主结果与迁移要分开

Table 2 与 Table 4 是分别针对对应基准训练后的结果, 均报告四轮独立评估的均值与标准差:

| 模型 | OSWorld | ScienceBoard |
| --- | ---: | ---: |
| SCALECUA-GLM-4.6V-Flash | $66.5\pm0.5$ | $49.4\pm2.8$ |
| SCALECUA-Qwen3-VL-8B | $67.7\pm1.2$ | $51.9\pm1.5$ |
| SCALECUA-Qwen3.5-9B | $68.7\pm0.7$ | $54.0\pm0.5$ |

单位均为百分比. OSWorld 上, 9B 模型在 50 步预算下超过论文列出的 EvoCUA-32B 的 56.7%、ComputerRL-9B {{<ref ComputerRL>}} 的 48.0%, 以及 100 步的 Kimi K2.5 的 63.3%. 但不同基线的 harness、观察接口和步数不完全相同, 不能直接视为严格控制其他因素后的纯训练算法优势.

论文后补 Table 3 还列出 SCALECUA-GLM-5.3-Flash 的 78.47%, 但该表使用统一框架的 OSWorld-v1 361 任务子集, 排除了八个 Google Drive 任务. 它不能与前面的 68.7% 直接相减, 作为同一模型或同一评估集上的提升.

真正的 OOD 实验使用只做过 OSWorld RL 的 checkpoint, 不在目标基准上训练. Qwen3.5-9B 的结果为:

| 迁移目标 | Base | OSWorld RL 后 |
| --- | ---: | ---: |
| ScienceBoard | 6.8 | 10.1 |
| OpenApps | 51.8 | 59.8 |
| OfficeWorld | 6.1 | 25.6 |

因此 **ScienceBoard 54.0% 不是 OSWorld 训练后的零样本迁移结果**. 迁移也并非始终正向: Qwen3-VL-8B 在 OpenApps 从 67.0% 降至 58.9%.

### 消融与训练效率

| OSWorld 配置 | 成功率 |
| --- | ---: |
| 完整 SCALECUA | 68.7% |
| 无 VeriGen, 基础模型起点 | 43.9% |
| 无 Frontier Sampling | 63.7% |
| 无 Visual Context Segmentation | 62.2% |

基础模型官方报告值为 41.8%, 作者在其框架下测得起点为 43.9%, 两者应分开. “无 VeriGen”行直接是基础模型, 也不能将 24.8 个百分点全部理解为在同样 RL 预算下仅替换任务生成器的独立效果.

任务来源消融中, 单 proposer 加基础过滤为 55.4%, 多角色验证修复为 64.6%, 再加入轨迹引导为 68.7%. 附录明确指出这些任务池并未匹配任务数量, 所以它同时反映质量、覆盖与规模变化.

速度实验在同一对照设置下, 逐步拆分的每训练步总时间为 750 秒, 分段后为 265 秒:

$$
\mathrm{Speedup}=\frac{750}{265}\approx2.83.
$$

Actor update 从 485 秒降至 154 秒, reference 阶段从 241 秒降至 88 秒. 这是该训练配置的时间收益, 不是 GUI 任务推理速度提高 2.83 倍, 也不是达到任意目标成功率所需总时间必然缩短同样倍数.

窗口扫描总体呈现中等 $K$ 更合适, 但附录 Table 18 会随 $K$ 调整 rollout/training 资源比例, 各机器规模的最佳点也不完全相同. 因而 $K=5$ 或 8 是工程上的折中设置, 不是普遍最优常数.

### 验证器质量与污染检查

完整生成流水线的 verifier 可执行率为 94.5%. 与之不同, 在 160 条轨迹的人工审计中, verifier 与专家判断的一致率只有 82.5%, 包含 10 个 false positive 与 18 个 false negative; verifier 判成功时的 precision 为 90.8%.

前一个数字回答“程序能否运行”, 后两个回答“是否判得对”. 这与 OSReward 的问题相呼应: 将 VLM 裁判替换成代码, 可以得到更便宜、可重复的奖励, 却不会自动消除错误奖励.

污染审计覆盖 1,874 条轨迹引导任务, 没有发现精确指令重复, 但更细的语义检查仍发现少量目标变体与任务改写. 作者将结论限定为存在有限的 benchmark 模式重叠, 没有声称整个发布池零污染, 也没有给出去除全部重叠后重新训练的结果.

此外, Figure 6 中虚线是外推而非实测. 训练 scaling 图把两条曲线都按 SCALECUA 的平均步时换算成统一 GPU-hours, 不是直接测量 GRPO 的实际 GPU 消耗. 可以据此观察共同归一化口径下的趋势, 不能把横轴误读为完全匹配实际计算成本的证明.

### 与 EvoCUA 的联系

两篇都强调任务必须可验证, 但优化经验的方式不同. EvoCUA 主要将成功轨迹变成 RFT 数据, 将失败分叉变成 DPO 偏好对; SCALECUA 则根据逐任务成功率主动分配在线 rollout, 用分段降低多轮 GRPO 的训练开销.

更重要的是, 它把“训练样本”与“完整执行轨迹”分开: 一条轨迹可以拆成多个段, 但每个生成 token 只训练一次, 仍使用其真实的 rollout 条件与轨迹奖励. 数据合成、课程采样和上下文打包分别作用于不同层面, 三者组合才构成这篇的扩展方案.
