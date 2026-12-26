---
title: 论文阅读 - GUI 智能体
description: "Am I OpenClaw?"
date: 2026-05-13
slug: paper-reading/gui-agents
image: cover.png
categories:
    - 论文
    - 计算机
tags:
    - RL
    - MLLM
materials:
    - text: "GUI Agents with Reinforcement Learning: Toward Digital Inhabitants"
      url: https://arxiv.org/abs/2604.27955
      alias: GUI-Agentic-RL-Survey
    - text: "UI-TARS: Pioneering Automated GUI Interaction with Native Agents"
      url: https://arxiv.org/abs/2501.12326
      alias: UI-TARS
    - text: "DigiRL: Training In-The-Wild Device-Control Agents with Autonomous Reinforcement Learning"
      url: https://arxiv.org/abs/2406.11896
      alias: DigiRL
    - text: "UI-R1: Enhancing Efficient Action Prediction of GUI Agents by Reinforcement Learning"
      url: "https://arxiv.org/abs/2503.21620"
      alias: GUI-Agentic-RL-Survey
    - text: "GTA1: GUI Test-time Scaling Agent"
      url: https://arxiv.org/abs/2507.05791
      alias: GTA1
    - text: "AutoWebWorld: Synthesizing Infinite Verifiable Web Environments via Finite State Machines"
      url: https://arxiv.org/abs/2602.14296
      alias: AutoWebWorld
    - text: "Trifuse: Enhancing Attention-Based GUI Grounding via Multimodal Fusion"
      url: https://arxiv.org/abs/2602.06351
      alias: Trifuse
    - text: "Hybrid Self-evolving Structured Memory for GUI Agents"
      url: https://arxiv.org/abs/2603.10291
      alias: HyMEM
    - text: "OS-Oracle: A Comprehensive Framework for Cross-Platform GUI Critic Models"
      url: https://arxiv.org/abs/2512.16295
      alias: OS-Oracle
    - text: "Continual GUI Agents"
      url: https://arxiv.org/abs/2601.20732
      alias: Continual-GUI-Agents
    - text: "WebSynthesis: World-Model-Guided MCTS for Efficient WebUI-Trajectory Synthesis"
      url: https://arxiv.org/abs/2507.04370
      alias: WebSynthesis
    - text: "SE-GA: Memory-Augmented Self-Evolution for GUI Agents"
      url: https://arxiv.org/abs/2605.16883
      alias: SE-GA
    - text: "CoAdapt-GUI: Joint Workflow Context and Policy Adaptation for Unseen GUI Applications"
      url: https://arxiv.org/abs/2608.11588
      alias: CoAdaptGUI
---

我们延续着 Agentic RL 的话题, [之前的博客](../agentic-rl) 中我们已经介绍了 Agentic RL 的一些基本概念和方法, 以及一些相关的论文. 由于 Agentic RL 的应用领域非常广泛, 包括了很多不同的任务和环境, 这里围绕综述 {{<cite GUI-Agentic-RL-Survey full>}} 着重讨论一下 GUI Agent.

## UI-TARS

字节的 UI-TARS {{<cite UI-TARS full>}} 是一个专门针对 GUI 交互的智能体. 作为一个 native 的 GUI Agent, 论文明确强调 UI-TARS 不依赖 HTML、accessibility tree 或人工写的多模块流程. GUI native model 虽然更理想, 但缺少大规模高质量 GUI 数据, 尤其缺少把感知、推理、记忆、动作串起来的完整交互轨迹

### 核心框架

UI-TARS 的 pipeline 并不特别, 基本上沿用的还是正常 Agentic RL 的框架.

{{% algo "UI-TARS: GUI Rollout" %}}

{{% algo/input %}}
任务指令 $I$, GUI 环境 $\mathcal{E}$, UI-TARS policy $\pi_\theta$, 最大交互步数 $T$, 最近截图窗口大小 $m$, 统一动作空间 $\mathcal{A}$.

{{% algo/output %}}
任务完成结果 $r$, 执行轨迹 $\tau$.

1. 初始化 GUI 环境, 截图和交互历史:
   $$
   s_0=\mathcal{E}.\mathrm{reset}(I)
   $$
   $$
   o_0=\mathcal{E}.\mathrm{screenshot}(s_0)
   $$
   $$
   H_0=\emptyset,\quad \tau=\emptyset
   $$
2. 构造模型输入:
   $$
   h_t=\mathrm{Serialize}
   \left(
   I,
   H_t,
   o_{\max(0,t-m+1):t}
   \right)
   $$
   其中 $H_t$ 包含历史 `Thought`、`Action` 和必要的状态摘要.
3. UI-TARS 生成下一步:
   $$
   (z_t,a_t)\sim \pi_\theta(\cdot \mid h_t)
   $$
   其中, $z_t$ 是 thought, $a_t \in \mathcal{A}$ 是 GUI action.
4. 如果 $a_t=\texttt{Finished()} $, 则停止执行, 进入评测阶段.
5. 如果 $a_t=\texttt{CallUser()}$, 则请求用户介入, 当前任务可记为需要人工帮助.
6. 否则, 将动作映射到真实 GUI 操作, 例如点击、输入、滚动、拖拽或快捷键:
   $$
   s_{t+1}=\mathcal{E}.\mathrm{step}(s_t,a_t)
   $$

7. 获取新截图:
    $$
    o_{t+1}=\mathcal{E}.\mathrm{screenshot}(s_{t+1})
    $$
8. 更新历史, 记录轨迹:
    $$
    H_{t+1}=H_t\oplus {z_t,a_t}
    $$
    $$
    \tau \leftarrow \tau \cup {o_t,z_t,a_t,o_{t+1}}
    $$
9. 重复 2-8 步骤, 直到达到最大步数后停止.
10. 用任务评测器判断最终状态是否达成目标 $r=\mathrm{Eval}(s_T,I)$
11. 返回 $(r,\tau)$

{{% /algo %}}

UI-TARS 把不同平台的 GUI 操作统一成一套 action schema. 比如桌面的 click 和移动端的 tap, 在语义上都归为坐标点击.

![UI-TARS](https://arxiv.org/html/2501.12326v1/extracted/6146349/figures/model_arc.png)

### 数据构造

在感知层面, 为了提升截图理解, UI-TARS 构造了大规模 GUI screenshot 数据, 并通过解析工具提取元素类型、层级、bounding box、文本内容等 metadata.

- 论文选择用解析工具提取元素 metadata, 其中每个元素包含:
   $$
   b_i=(\mathrm{type}_i,\mathrm{text}_i,\mathrm{bbox}_i,\mathrm{depth}_i)
   $$
- 基于这些数据, 论文设计了五类任务: 元素描述 (element description)、页面描述 (dense captioning)、状态转移描述 (state transition captioning)、GUI 问答 (GUI QA)、元素标记 (Set-of-Mark).

在动作层面, UI-TARS 训练模型直接预测元素坐标. 做法是用元素 bbox 的中心点作为点击点, 并将坐标归一化到屏幕尺寸, 从而适配不同分辨率. 论文也整合了 SeeClick、GUIAct、MultiUI 等开源数据, 并统一到自己的 action space.

![UI-TARS 数据示例](https://arxiv.org/html/2501.12326v1/x1.png)

### 显式推理

原始动作轨迹通常只有观察和动作, 没有显式推理. UI-TARS 的做法是给轨迹补上 thought, 把数据格式扩展一个 thought 字段.

{{% algo "UI-TARS: Thought Augmentation" %}}

{{% algo/input %}}
动作轨迹集合 $\mathcal{D}_{trace}$, VLM 标注器 $\mathcal{M}$, 早期 UI-TARS checkpoint $\pi_{\theta_0}$.

{{% algo/output %}}
带 thought 的轨迹集合 $\mathcal{D}_{thought}$.

1. 对每条轨迹和对每一步 $t$, 构造上下文:
   $$
   \tau=(o_1,a_1,o_2,a_2,\dots,o_T,a_T)
   $$
   $$
   c_t=(I,o_{\le t},a_{\lt t})
   $$
2. 使用 ActRe 方式, 给定当前上下文和目标动作 $a_t$, 反向生成 thought:
   $$
   z_t=\mathcal{M}(c_t,a_t)
   $$
3. 约束 thought 覆盖以下 reasoning pattern:
   - task decomposition；
   - long-term consistency；
   - milestone recognition；
   - trial and error；
   - reflection.
4. 为减少“事后合理化”问题, 不提前给定真实动作, 使用 thought bootstrapping, 采样多个候选并选择能导向正确动作的思考-动作对:
     $$
     (z_t^j,a_t^j)\sim \pi_{\theta_0}(\cdot\mid c_t)
     $$
5. 得到增强轨迹:
   $$
   \tau^*=(o_1,z_1,a_1,\dots,o_T,z_T,a_T)
   $$
6. 返回 $\mathcal{D}_{thought}$

{{% /algo %}}

![UI-TARS 思考模式示例](https://arxiv.org/html/2501.12326v1/extracted/6146349/figures/thought_pattern.png)

### 在线轨迹 Bootstrapping

论文认为 GUI agent 的最大瓶颈是缺少真实交互过程数据, 所以它让模型在大量虚拟 PC 上执行任务, 自动收集 trace, 大致流程是:

1. 构造任务目标集合: $ \mathcal{G}_i=\mathcal{G}_{human}\cup\mathcal{G}_{model}$
2. 在多个虚拟机中并行执行任务, 得到原始轨迹集合 $\mathcal{T}_{raw}={\tau_j}$
3. 使用 rule-based reward 过滤明显异常轨迹, 例如重复点击、无效操作.
4. 使用 VLM scoring 对剩余轨迹打质量分并丢弃低质量轨迹.
5. 对部分轨迹进行人工审查, 找到首次错误步骤并丢弃错误之后的部分.

此外, 普通 offline 数据往往是“完美轨迹”, 模型学不到如何从错误中恢复. UI-TARS 因此用自己生成的错误轨迹构造两类数据:

- 错误纠正 (error correction): 指出某一步错了, 并标注正确思考/动作;
- 预先反应 (post-reflection): 假设错误已经发生, 标注下一步如何补救.

论文明确提出这里采用 DPO 优化:

$$
\mathcal{L}_{DPO}=-\log \sigma \left[ \beta \left( \log \frac{\pi_\theta(a_t^+\mid s_t)}{\pi_{\mathrm{ref}}(a_t^+\mid s_t)}- \log \frac{\pi_\theta(a_t^-\mid s_t)}{\pi_{\mathrm{ref}}(a_t^-\mid s_t)}\right)\right]
$$

![UI-TARS 轨迹 Bootstrapping](https://arxiv.org/html/2501.12326v1/extracted/6146349/figures/online_bootstrap.png)

## DigiRL

DigiRL 是一个基于 evaluator 和 value-based filtering 训练能持续改进的设备控制 agent, 主要面向安卓系统.

DigiRL 把 Android 设备控制建模成有限时长 MDP:

$$
\mathcal{M}=(\mathcal{S},\mathcal{A},P,R,H)
$$

- State: Android 当前界面状态, 通常由截图表示.
- Observation: 当前截图, 论文实现中还会用最近两张截图.
- Action: Tap / Swipe / Type / Back / Home / Enter 等 GUI 操作.
- Reward: episode 结束后由 evaluator 判断任务是否成功. 成功为 1, 失败为 0.
- H: 最大交互步数.

DigiRL 分成 Offline RL initialization 和 Offline-to-Online RL 两个训练阶段.

![DigiRL 训练阶段](https://arxiv.org/html/2406.11896v1/x1.png)

rollout 阶段和一般的 Agentic RL 别无二致, 在此省去.

对于 Offline RL initialization, 用旧 policy 先跑出一批离线 GUI 轨迹, 用 evaluator 标成功/失败, 再主要模仿成功轨迹中的动作, 把 agent 初始化到一个能做 Android 操作控制的起点, 之后才进入真正的 offline-to-online RL. 我们这里更关注 Offline-to-Online RL 阶段.

{{% algo "DigiRL: Offline-to-Online Training" %}}

{{% algo/input %}}
任务集合 $\mathcal{I}$, Android 环境 $\mathcal{E}$, 初始 VLM policy $\pi_\theta$, 离线轨迹数据 $\mathcal{D}_{off}$, 自动 evaluator $\mathrm{Eval}$, 最大步数 $H$, 训练轮数 $N$, instruction-level value $V_{\phi}^{inst}$, step-level value $V_{\psi}^{step}$.

{{% algo/output %}}
训练后的 device-control policy $\pi_{\theta'}$.

1. 初始化 replay buffer:
   $$
   \mathcal{B}\leftarrow \mathcal{D}_{off}
   $$
2. 使用离线成功轨迹初始化 actor 参数 $\theta$.
3. 对 $n=1,\dots,N$, 执行 online 训练循环.
4. 从任务集合中采样一批 instruction $I_1,\dots,I_B\sim \mathcal{I}$, 并在多个 Android 模拟器中并行 rollout:
   $$
   \tau_i=\mathrm{Rollout}(\pi_\theta,\mathcal{E},I_i,H)
   $$
5. 使用自动 evaluator 判断每条轨迹是否成功:
   $$
   R_i=\mathrm{Eval}(I_i,\tau_i)
   $$
6. 将新轨迹加入 replay buffer:
   $$
   \mathcal{B}
   \leftarrow
   \mathcal{B}\cup{(\tau_i,R_i)}_{i=1}^B
   $$
7. 训练 instruction-level value:
   $$
   V_{\phi}^{inst}(I)\approx \mathbb{E}[R\mid I]
   $$
8. 训练 step-level value:
   $$
   V_{\psi}^{step}(s_t,I)\approx \mathbb{E}[R\mid s_t,I]
   $$
9. 对每条轨迹计算 instruction-level 学习信号, 并只保留高学习信号的轨迹:
    $$
    u(\tau,I)=R(\tau)-V_{\phi}^{inst}(I)
    $$
    $$
    \mathcal{B}_{inst} = \mathrm{TopK}_{\tau\in\mathcal{B}}
    \left(u(\tau,I)\right)
    $$
10. 对轨迹中的每个动作计算 step-level advantage:
    $$
    A^{step}(s_t,a_t,I) = Q(s_t,a_t,I)-V_{\psi}^{step}(s_t,I)
    $$
    这里 $Q$ 就是蒙特卡洛得到的 Q 函数.
11. 用 doubly-robust 得到更稳定的 advantage 替代 10 中的结果:
    $$
    \widehat{A}^{step}(s_t,a_t,I) = \lambda^{H-t}r(s_H,a_H,I) + \\
    (1-\lambda^{H-t}r(s_H,a_H,I))\left(V_{\psi}^{step}(s_{t+1},I)+r(s_t,a_t,I)-V_{\psi}^{step}(s_t,I)\right)
    $$
12. 根据阈值保留 advantage 动作:
    $$
    \mathcal{D}_{filter} = \{(s_t,a_t,I)\mid \widehat{A}^{step}(s_t,a_t,I) \gt 1/H\}
    $$
13. 用过滤后的动作更新 actor:
    $$
    \theta
    \leftarrow
    \arg\max_\theta
    \sum_{(s_t,a_t,I)\in\mathcal{D}_{filter}}
    \log \pi_\theta(a_t\mid s_t,I)
    $$
14. 返回最终 policy $\pi_{\theta'}$.

{{% /algo %}}

![DigiRL](https://arxiv.org/html/2406.11896v1/x5.png)

## UI-R1

UI-R1 是首个通过 DeepSeek R1 风格的强化学习, 在 GUI 动作预测任务上提升 MLLM 推理能力的框架.

UI-R1-3B 的 RL 训练方案还是 GRPO. 公式这里略去. 其奖励设计为:

$$
R = R_T + R_C + R_F
$$

- 第一个代表动作类型奖励（click,scroll 等）, 二元奖励[0,1]
- 第二个代表动作坐标奖励, 命中 grounding 奖励, 二元奖励[0,1]
- 第三个代表模型回复格式奖励, 论文没有提到奖励值如何计算

后面作者又追加了个 UI-R1-E-3B, 加入了两个额外的训练阶段: DAST 和 NOTHINK.

DAST 中, 考虑了模型 Token 预算限制.

$$
R = R_T + R_C + R_F + R_L
$$

这里 $R_L$ 是一个长度奖励:

$$
R_L = \begin{cases}
\max(-0.5 \lambda + 0.5, 0.1) & \text{if correct}  \\
\min(0.9 \lambda - 0.1, -0.1) & \text{if incorrect}
\end{cases}
$$

其中 $\lambda$ 由期望 Token 预算 $L_{bugdet}$ 得到:

$$
\lambda = \frac{L_{i} - L_{budget}}{L_{budget}}
$$
$$
L_{budget} = p L_r + (1-p) L_{\max}, ~ p = c/N
$$

- $c$: 某个问题得到正确答案的数量
- $N$: 该问题的总回答数量
- $L_r$: 该问题正确回答的平均长度
- $L_{\max}$: 该问题的最大回答长度

NOTHINK 是去除掉 think 标签, 在任务回答中去除显式思考.

![UI-R1](https://pic1.zhimg.com/v2-72a48a05acd5f8edefda33850445f244_1440w.jpg)

## GTA1

论文 {{<cite GTA1 full>}} (2026 ICLR) 提出每一步用 test-time scaling 选更好的 GUI 动作规划, 再用 RL 训练出的定位模型把它落到精确坐标.

### 测试时 scaling

{{% algo "GTA1: Test-Time Scaling Rollout" %}}

{{% algo/input %}}
用户任务 $I$, GUI 环境 $\mathcal{E}$, planner $\pi_P$, judge $\pi_J$, grounding model $g_\theta$, 每步候选数 $K$, 最大步数 $T$.

{{% algo/output %}}
最终 GUI 状态 $s_T$, 执行轨迹 $\tau$, 任务成功标记 $r$.

1. 初始化环境 $s_0$, 初始截图 $x_0$, 轨迹 $\tau = \emptyset$.
2. 对每一步 $t=0,1,\dots,T-1$:
3. 构造 planner 上下文$h_t$, 包括用户指令 $I$、历史动作、历史观察 $\tau$ 和当前截图 $x_t$.
4. planner 并行采样 $K$ 个候选动作:
   $$
   p_t^1,\dots,p_t^K \sim \pi_P(\cdot \mid h_t)
   $$
5. judge 根据用户目标、当前截图和历史轨迹选择最合适候选:
   $$
   j^\star = \arg\max_j \pi_J(p_t^j \mid I,\tau,x_t)
   $$
   $$
   p_t^\star = p_t^{j^\star}
   $$
6. 如果 $p_t^\star$ 是坐标型动作, 由定位模型预测点击坐标:
     $$
     c_t = g_\theta(x_t,p_t^\star)
     $$
   之后构造真实可执行动作:
     $$
     a_t = \mathrm{BindCoordinate}(p_t^\star,c_t)
     $$
   否则直接执行.
7. 在 GUI 环境中执行动作:
   $$
   s_{t+1} = \mathcal{E}.\mathrm{step}(s_t,a_t)
   $$
8. 获取新截图:
   $$
   x_{t+1} = \mathcal{E}.\mathrm{observe}(s_{t+1})
   $$
9. 更新轨迹:
    $$
    \tau \leftarrow \tau \cup {p_t^\star,a_t,x_{t+1}}
    $$
10. 如果 planner / judge 判定为结束, 或任务达到终止条件, 停止执行.
11. 返回 $(s_T,\tau,r)$

{{% /algo %}}

算法的关键是每一步做局部多候选选择.

### 定位模型

GTA1 的定位部分和 UI-R1 很像.

{{% algo "GTA1: Grounding GRPO" %}}

{{% algo/input %}}
GUI 定位数据集 $\mathcal{D}={(x_i,p_i,b_i)}$, 其中 $x_i$ 是截图, $p_i$ 是动作, $b_i=(x_{\min},y_{\min},x_{\max},y_{\max})$ 是目标 UI 元素 bbox. 定位策略 $g_\theta$, 每个样本采样数 $N$.

{{% algo/output %}}
训练后的定位模型 $g_{\theta'}$.

1. 对每个样本 $(x_i,p_i,b_i)$, 由于 HTML parser 得到的 bbox 有时会因为 UI 动画、渲染延迟等原因和真实视觉元素错位, 先用 OmniParser 检测截图中的 UI 元素框, 然后丢弃和检测框最大 IoU 低于阈值的样本.
2. 策略直接采样 $N$ 个坐标预测:
   $$
   o_i^1,\dots,o_i^N \sim g_\theta(\cdot \mid h_i)
   $$
   其中:
   $$
   o_i^n=(\hat{x}_i^n,\hat{y}_i^n)
   $$
3. 对每个预测计算 click reward:
   $$
   r_i^n =
   \mathbf{1}
   [
   x_{\min}\leq \hat{x}_i^n \leq x_{\max}
   \land
   y_{\min}\leq \hat{y}_i^n \leq y_{\max}
   ]
   $$
4. 对同一组采样结果, 得到 advantage:
   $$
   A_i^n =
   \frac{
   r_i^n-\mathrm{mean}(r_i^1,\dots,r_i^N)
   }{
   \mathrm{std}(r_i^1,\dots,r_i^N)
   }
   $$
5. 用 GRPO 更新定位策略:
   $$
   \theta
   \leftarrow
   \mathrm{GRPO}(\theta, A)
   $$
6. 返回训练后的定位模型 $g_{\theta'}$.

{{% /algo %}}

![GTA1](./GTA1.png)

实验表明 scale 的 $K$ 越大, 任务成功率越高.

![GTA1 scale 效果, 从左到右依次是 15, 50, 100 步任务](./GTA1-Scaling.png)

GTA1 特意提到不提示模型先生成 CoT, 而是直接输出预测坐标. reward 则检查预测坐标是否落在标注 bbox 内, 而非使用 bbox 的 IoU, 具体这里参看消融实验:

![GTA1 消融实验](./GTA1-Ablation.png)

## AutoWebWorld

论文 {{<cite AutoWebWorld full>}} (IMCL 2026) 讨论的是 Web GUI agent 的数据合成问题. agent 只能看到渲染后的页面截图或 DOM 片段, 看不到网站内部状态. 页面看起来可能更新了, 但是否真的达到了预期的状态, 外部观察并不总是可靠. 因此网站数据管线通常需要人工标注或 LLM judge 判断轨迹是否正确. 这就是论文说的验证瓶颈: 成本高, 判断不稳定, 而且每多生成一条轨迹都要验证成本.

这篇论文反过来: 不从真实网站里猜测内部状态, 而是先显式定义网站的有限状态机 (Finite State Machine, FSM), 再让 coding agent 把 FSM 翻译成可运行的合成网站. 这样任务是否成功不再依赖外部 judge, 而是由 FSM 的状态转移和终止状态直接判定.

![AutoWebWorld Teaser](https://arxiv.org/html/2602.14296v1/x1.png)

### 状态建模

论文把 Web GUI 交互建模成:

$$
\mathcal{M}=\langle S,A,T,O\rangle
$$

其中 $S$ 是环境内部语义状态, $A$ 是可执行动作空间, $T:S\times A\rightarrow S$ 是确定性状态转移, $O$ 把内部状态渲染成 agent 可见观察, 例如网页截图.

关键是区分内部状态 $s_t$ 和观察 $o_t$:

$$
o_t=O(s_t)
$$

之前很多 GUI 数据只记录 $o_t$ 和动作 $a_t$, 但 AutoWebWorld 要显式维护 $s_t$. 论文定义一个状态为:

$$
s_t=(p_t,\sigma_t)
$$

$p_t$ 是当前页面 id, $\sigma_t$ 是页面签名 (page signature), 由一组结构化变量构成:

$$
\sigma_t=\{v_1^{(p_t)},v_2^{(p_t)},\ldots,v_{K(p_t)}^{(p_t)}\}
$$

这些变量只记录会影响任务成功或后续可达性的关键信息, 例如搜索词、筛选条件、排序方式、分页位置、表单输入值、购物车内容、选中的 item 等.

对页内动作, 页面 id 不变, 只更新 signature; 对跨页面动作, 切换到目标页面并初始化/继承部分状态:

$$
T(s,a)=
\begin{cases}
(p,\mathrm{Apply}(\sigma,\mathrm{eff}(s,a))), & \text{in-page} \\
(p',\mathrm{Init}(p')\oplus \mathrm{Carry}(\sigma')), & \text{cross-page}
\end{cases}
$$

### 生成流程

AutoWebWorld 的 pipeline 有四步:

1. FSM 生成. 给定参考网站, 多 agent 框架生成 FSM, 包含页面集合、每页签名、动作、动作影响、终止状态.
2. Web 环境生成. 用 coding agent 把 FSM 翻译成 Vue 前端项目, 并用参考网站作为 style anchor.
3. 轨迹搜索. 在 FSM 状态图上用 BFS 枚举到达目标状态的最短路径.
4. 轨迹过滤. 将 BFS 得到的语义动作展开为 GUI atomic operation, 用 Playwright 在生成网站中回放, 只保留能完整执行且到达目标状态的轨迹.

{{% algo "AutoWebWorld: FSM 到可验证轨迹" %}}

{{% algo/input %}}
Web 主题 $w$, 参考网站名称 $r$, FSM 生成器 $\mathcal{G}_{fsm}$, coding agent $\mathcal{G}_{code}$, 最大 BFS 深度 $L$.

{{% algo/output %}}
合成网站 $\mathcal{W}$, 验证轨迹集合 $\mathcal{D}$.

1. 根据主题生成候选 FSM:
   $$
   F_0=\mathcal{G}_{fsm}(w,r)
   $$
2. 用验证器检查 $F_i$ 的页面、动作、动作影响和终止状态.
3. 如果检查失败, improver 根据错误位置生成新 FSM:
   $$
   F_{i+1}=\mathrm{Improve}(F_i,\mathrm{Issues}(F_i))
   $$
   重复直到得到有效 FSM $F^\star$.
4. coding agent 根据 $F^\star$ 生成可运行前端:
   $$
   \mathcal{W}=\mathcal{G}_{code}(F^\star,r)
   $$
   如果 build 或运行失败, 将错误日志返回 coding agent 自修, 直到网站可执行.
5. 从初始状态 $s_0$ 开始, 在 FSM 图上 BFS. 对每个状态 $s=(p,\sigma)$, 只扩展满足 $pre(s,a)=1$ 的动作:
   $$
   s'=T(s,a)
   $$
6. 当目标谓词 $G(s)$ 成立时, 保存语义轨迹:
   $$
   (s_0,a_1,s_1,\ldots,a_T,s_T)
   $$
7. 将每个语义动作 $a_t$ 展开成预定义 GUI procedure, 例如 click / type / hover / scroll.
8. 用 Playwright 在 $\mathcal{W}$ 中回放 GUI procedure, 通过 selector 获取元素 bbox 并执行原子操作.
9. 如果任一步无法定位元素、无法执行或最终没有到达目标状态, 丢弃该轨迹.
10. 返回所有通过执行过滤的轨迹 $\mathcal{D}$.

{{% /algo %}}

这里最关键的设计是两层轨迹:

正确性的来源是 FSM, GUI procedure 只是实现方式. 这点和真实网站采样不同.

![AutoWebWorld](https://arxiv.org/html/2602.14296v1/x2.png)

### 训练

论文用 AutoWebWorld 轨迹训练 Qwen2.5-VL-3B 和 Qwen2.5-VL-7B. 为了避免同一任务下大量相似轨迹造成过拟合, 作者对同一任务的平行轨迹只采样一条.

GRPO reward 包含三部分:

$$
R(y,y^\star)=R_{\mathrm{act}}(y,y^\star)+R_{\mathrm{coord}}(y,y^\star)+R_{\mathrm{fmt}}(y)
$$

第一项是动作类型是否匹配. 第二项是坐标定位 reward. 对 click / hover 这类动作, 需要预测点落在目标 bbox 内. 第三项是格式 reward.

和 UI-R1、GTA1 的定位奖励接近, 只是 AutoWebWorld 的 bbox 来自可执行前端中的元素 selector 和 Playwright 回放, 不需要人工标注.

## Trifuse

论文 {{<cite Trifuse full>}} 讨论的是 GUI 定位. 主流 GUI 定位方法通常是训练式的: 用大量 GUI 标注数据微调 MLLM, 让模型直接预测目标元素坐标. 这类方法效果强, 但需要昂贵标注, 对新应用、新布局、新系统也未必泛化. 另一条路线是 attention-based 定位: 不训练, 直接利用 MLLM 内部 attention map 作为定位信号. TAG 就是这类代表, 但单看注意力往往噪声大, 精度不够.

![两种定位路线](https://arxiv.org/html/2602.06351v1/1intro.png)

Trifuse 的观点是: 注意力本身是有语义理解的, 问题在于 GUI 里缺少明确的空间锚点. 所以它把三种互补信号 attention, OCR, caption 融合起来.

### Attention 提取

论文 MLLM 选取 Qwen2.5-VL, 设 GUI 截图经过视觉编码器后得到 patch token:

$$
V=[v_1,\ldots,v_{|V|}]
$$

用户指令 token 为:

$$
Q=[q_1,\ldots,q_{|Q|}]
$$

在第 $l$ 层第 $h$ 个注意力头中, token $q_i$ 对视觉 patch 的注意力向量记为:

$$
a^{l,h}_{q_i}\in\mathbb{R}^{|V|}
$$

直接聚合所有 token 和所有 head 不好, 因为指令里有很多无关词, MLLM 里也有很多 head 并不负责空间定位. Trifuse 因此做两级过滤.

第一步是 token filtering. 对每个文本 token $q_i$, 计算它和视觉 patch 的相关性:

$$
S(q_i)=\sum_{v_j\in V}\mathbf{1}[\cos(q_i,v_j)>\tau_v]\cdot \cos(q_i,v_j)
$$

然后保留得分最高的 top-k token. 论文实验中取 k=1.

第二步是 head filtering. 对每个 head 的 attention map, 先用连通组分分析得到若干空间连通区域 $R=\{r_1,\ldots,r_{|R|}\}$, 再计算空间熵:

$$
H(a^{l,h}_{q_i})=-\sum_{r_j\in R} R_j\log R_j
$$

其中 $R_j$ 是落在第 $j$ 个连通区域上的归一化注意力质量. 熵越低, 说明这个 head 的注意力越集中, 越可能适合 grounding. Trifuse 保留空间熵最低的 top-k head, 实验中取 k=6.

最后对过滤后的 token 和 head 加权聚合:

$$
a_{\mathrm{attn}}=
\sum_{q_i\in Q_{\mathrm{filter}}}
\mathrm{softmax}(S(q_i))
\sum_{(l,h)\in H_{\mathrm{filter}}(q_i)}
\mathrm{softmax}(-H(a^{l,h}_{q_i}))a^{l,h}_{q_i}
$$

得到 attention heatmap.

### OCR 和 Caption 热力图

OCR 模态 (论文中用 PaddleOCR v4) 先用现成 OCR 引擎抽取文本实例:

$$
T=\{t_1,\ldots,t_{|T|}\}
$$

每个文本实例 $t_k=\{b_k,s_k,c_k\}$, 其中 $b_k$ 是 bbox, $s_k$ 是识别出的文本, $c_k$ 是检测置信度. 它和指令 token 的相关性定义为:

$$
r_k^{ocr}=\cos(e(s_k),Q_{\mathrm{filter}})\cdot c_k
$$

再把这个分数投影到视觉 patch 网格上:

$$
a_j^{ocr}=\sum_{k:v_j\cap b_k\ne\emptyset} r_k^{ocr}
$$

Caption 模态 (论文中用 OmniParser) 类似, 只是对象从 OCR 文本变成图标检测和图标 caption. 每个 icon 实例 $g_k=\{b_k,d_k,c_k\}$, 其中 $d_k$ 是图标语义描述:

$$
r_k^{cap}=\cos(e(d_k),Q_{\mathrm{filter}})\cdot c_k
$$

然后同样投影为 patch-level caption 热图:

$$
a_j^{cap}=\sum_{k:v_j\cap b_k\ne\emptyset} r_k^{cap}
$$

### CS 融合

有了三张热力图之后, 简单平均并不好. OCR 对文本强但对图标弱; caption 对图标有帮助但质量不稳定; attention 覆盖广但定位粗. 固定权重也很难适配不同任务.

Trifuse 提出 Consensus-SinglePeak (CS) fusion, 进行元素平均融合:

$$
M_{\mathrm{final}}=M_{\mathrm{cons}}\oplus M_{\mathrm{single}}
$$

其中 consensus 项强调三种模态共同支持的区域:

$$
M_j^{cons}=a_j^{attn}\odot a_j^{ocr}\odot a_j^{cap}
$$

这里 $\odot$ 指逐元素相乘. single-peak 项则保留某个模态特别强、但其他模态不一定同时强的峰值. 对每个模态 $s\in\{attn,ocr,cap\}$, 先选出超过阈值的峰:

$$
P_s=\{j\mid a_j^s>\tau_s\}
$$

再用其他模态对这个峰的支持估计置信度:

$$
conf_{s,j}=\sigma\left(\alpha\cdot
\frac{\sum_{s'\ne s}a_j^{s'}}{a_j^s+\epsilon}
-\beta\right)
$$

也就是说希望其他模态也有支持, 如果没有那就很有可能是噪声.

$$
W_{s,j}=1+\lambda(2conf_{s,j}-1)
$$

最后:

$$
M_j^{single}=\sum_s \mathbf{1}(j\in P_s)W_{s,j}a_j^s
$$

我的理解是, consensus 负责稳健性, single-peak 负责不要错过某个模态独有的强证据. 比如目标是文字按钮时, OCR 可能最可靠; 目标是无文字图标时, caption 或 attention 可能更可靠.

### 两阶段定位

由于 MLLM 输入通常会把高分辨率截图下采样, patch 粒度较粗, 直接从 fused heatmap 取最大点会损失小元素定位精度. Trifuse 因此使用两阶段 zoom-in, 细节略去.

这个技巧和 GUI agent 里常见的 crop-then-ground 思路一致, 不需要额外训练.

{{% algo "Trifuse" %}}

{{% algo/input %}}
GUI 截图 $V$, 用户指令 $Q$, MLLM $\mathcal{M}$, OCR 引擎 $\mathcal{O}$, 图标解析器 $\mathcal{C}$.

{{% algo/output %}}
目标元素坐标 $\hat{p}$.

1. 用 $\mathcal{M}$ 提取文本 token 到视觉 patch 的 attention.
2. 根据 token-image relevance 选择 $Q_{\mathrm{filter}}$.
3. 对每个候选 head 计算空间熵, 保留 $H_{\mathrm{filter}}$.
4. 聚合得到 attention heatmap $a_{\mathrm{attn}}$.
5. 用 $\mathcal{O}$ 检测文本 bbox 和文本内容, 计算 OCR relevance 并投影成 $a_{\mathrm{ocr}}$.
6. 用 $\mathcal{C}$ 检测图标 bbox 和 caption, 计算 caption relevance 并投影成 $a_{\mathrm{cap}}$.
7. 计算 consensus heatmap:
   $$
   M_{\mathrm{cons}}=a_{\mathrm{attn}}\odot a_{\mathrm{ocr}}\odot a_{\mathrm{cap}}
   $$
8. 对每个模态选择高响应峰值, 用其他模态支持度动态放大或削弱, 得到 $M_{\mathrm{single}}$.
9. 融合:
   $$
   M_{\mathrm{final}}=M_{\mathrm{cons}}\oplus M_{\mathrm{single}}
   $$
10. 从 $M_{\mathrm{final}}$ 中找到粗定位区域, 裁剪原图并放大.
11. 在裁剪图上重复 1-9, 输出最终坐标 $\hat{p}$.

{{% /algo %}}

![Trifuse](https://arxiv.org/html/2602.06351v1/2framework.png)

## HyMEM

与前面主要讨论的定位方法不同, 论文 {{<cite HyMEM full>}} 讨论的是 GUI agent 的外部记忆.

已有 memory 方法通常比较扁平. HyMEM 的思路是把文本经验和 embeddings 合起来: 离散记忆负责高层策略, 连续记忆负责保留多模态轨迹细节, 再用图结构把相关经验连接起来:

$$
G=(V,E)
$$

每个节点 $v_i\in V$ 表示一条成功 GUI 交互轨迹, 节点内部是一个混合表示:

$$
v_i=(c_i,A_i,m_i)
$$

- $c_i$: 高层策略摘要, 例如“先按价格从低到高筛选”.
- $A_i$: 中层语义标签, 例如 `#search`, `#filter`, `$price`.
- $m_i$: 底层连续轨迹 embedding, 用来保留截图、动作、UI 细节.

节点编码时, 论文用 Qwen2.5-VL-7B 生成 strategy 和 attribute. 连续轨迹 embedding 则沿用 CoMEM, 把整条轨迹压成 8 个 embedding, 推理时可以拼到 GUI agent 的 embedding layer 里.

图的边主要根据中层属性建立. 如果两个轨迹节点共享相同或相近的 attribute, 就建立连接.

### 全局自演化

新成功轨迹到来时, HyMEM 先检索相似节点, 再用 VLM 判断信息增益.

对新轨迹:

$$
\tau=[q,o_1,a_1,\ldots]
$$

先用 CLIP 文本编码任务 $q$, 用 CLIP 图像编码初始观察 $o_1$, 拼成检索向量:

$$
v=[\mathrm{CLIP}_{txt}(q);\mathrm{CLIP}_{img}(o_1)]
$$

然后用 FAISS 找 top-K 相似轨迹节点及其相连 strategy / attribute 节点. 接着 VLM judge 根据新轨迹和邻居节点判断三种更新操作:

- ADD: 新轨迹包含已有图里没有的策略或属性, 新建节点.
- MERGE: 新轨迹和已有策略相同, 但提供了补充证据, 合并进已有节点并更新属性.
- REPLACE: 新轨迹是同一策略下更好的执行版本, 例如步数更少、风险更低, 替换旧证据.

这个机制解决的是 memory bank 规模失控问题.

{{% algo "HyMEM" %}}

{{% algo/input %}}
当前记忆图 $G=(V,E)$, 新成功轨迹 $\tau=(q,o_1,a_1,\ldots)$, 检索器 $\mathrm{Retrieve}$, VLM judge $J$.

{{% algo/output %}}
更新后的记忆图 $G'$.

1. 构造新轨迹检索向量:
   $$
   v=[\mathrm{CLIP}_{txt}(q);\mathrm{CLIP}_{img}(o_1)]
   $$
2. 在已有轨迹节点中检索相似邻居:
   $$
   \mathcal{N}=\mathrm{Retrieve}(v,G)
   $$
3. 将新轨迹、相似轨迹、对应截图和已有 strategy / attribute 输入 VLM judge.
4. judge 输出结构化决策:
   $$
   d=J(\tau,\mathcal{N})\in\{\mathrm{ADD},\mathrm{MERGE},\mathrm{REPLACE}\}
   $$
5. 如果 $d=\mathrm{ADD}$, 则新建 strategy / attribute / trajectory 节点并连边.
6. 如果 $d=\mathrm{MERGE}$, 则把新轨迹作为补充证据接入已有节点, 并合并新属性.
7. 如果 $d=\mathrm{REPLACE}$, 则用新轨迹替换旧轨迹证据, 更新 attribute 连接.
8. 根据新共现关系增强 strategy 和 attribute 之间的边.
9. 返回更新后的图 $G'$.

{{% /algo %}}

### 推理方法

推理时 HyMEM 不是只在任务开始检索一次, 而是维护动态工作记忆.

首先根据当前任务和初始截图构造多模态查询 embedding, 找到若干种子 nodes. 然后对每个种子 node, 收集 1-hop 邻居, 重新按相似度排序, 加入 top-k 邻居. 多轮扩展并排序后得到更丰富的节点集合.

之后 HyMEM 把这些节点转成两种上下文:

1. 离散 Guidance Instructions: 用 VLM 把相关 strategy / attribute 消化成简短可执行建议, 注入 system prompt.
2. 连续 trajectory embeddings: 把相关轨迹 embedding 拼入 VLM 输入, 提供难以文本化的视觉和动作细节.

此外, GUI 长程任务会发生阶段切换. 比如一开始在搜索页面, 后来进入筛选页面, 再进入 checkout 页面. 如果一直使用初始检索的记忆, 很快会过期. 因此 HyMEM 在每一步后比较 $o_t\rightarrow o_{t+1}$, 判断是否发生阶段切换. 如果发生, 就保留长期目标和仍然相关的指令, 丢弃过期部分, 再基于新状态重新检索并刷新 working memory.

![HyMEM](https://arxiv.org/html/2603.10291v1/figures/main_figure.png)

## OS-Oracle

论文 {{<cite OS-Oracle full>}} 关注的是 GUI agent 的批评模型. 先让 agent 提出动作, 再让另一个模型判断这个动作该不该执行.

论文总结了当前 CUA 常见的四类错误:

- Operation Failure (OF): 没有感知到细微状态变化, 例如输入框还没激活就开始 type, 点击后没变化却重复点, 或者已经滚到底还继续 scroll.
- Inefficient Error State Recovery (IESR): 进入错误 UI 状态后不会恢复, 例如应该 back 却错误操作.
- Mistimed Task Termination (MTT): 对完成状态判断不准, 包括过早 done 和完成后继续做多余操作.
- Inaccurate Element Localization (IEL): 动作类型对, 但点错元素或坐标落在可点击区域外.

### Critic 定义

OS-Oracle 采用逐点评分 (独立评估每个候选的回应), 而不是配对排序 (识别给定对候选中较好的答案). 理由是 GUI 任务里两个候选动作可能都错, 强行让模型二选一会制造错误偏好.

给定任务目标 $g$, 历史记忆 $m_t$, 当前截图 $o_t$, 以及候选动作 $a_t$, 批评模型输出理由和二元判断:

$$
r_t,j_t=M_{\mathrm{critic}}(g,m_t,o_t,a_t)
$$

其中 $r_t$ 是文字理由, $j_t\in\{\mathrm{Yes},\mathrm{No}\}$ 表示这个动作是否有助于完成任务.

在线使用时, OS-Oracle 可以作为 pre-critic. 基础 agent 先提出候选动作 $a_t$. 然后 OS-Oracle 判断 $a_t$ 是否正确. 如果不是就让基础 agent 重新生成动作, 最多重试 3 次. 说白了也就一个动作门控.

### 数据构造

训练 critic 最大的问题是负样本. 现有 GUI 轨迹数据大多正确动作多, 错误动作少. 直接从失败轨迹里找错步也很难, 因为任务失败经常是多步错误累积的结果, 很难精确归因到某一步.

OS-Oracle 的做法是从已有正确轨迹中抽取正样本, 再用规则合成 hard negatives. 这些负样本对应上面的四类错误. 构造比较工程化:

- OF: 把 `type` 插到对应 `click` 之前, 重复 eligible click, 或者在滚动边界追加多余 scroll.
- IESR: 找相似截图的其他轨迹, 注入不属于当前状态的后续动作; 在这种错误状态下, 除 `back` 之外的动作都可视为负样本.
- MTT: 对成功轨迹追加多余动作, 或者截断未完成轨迹后提前终止.
- IEL: 用 OmniParser V2 检测可交互元素, 再采样其他 UI 元素作为错误点击目标.

{{% algo "OS-Oracle: Critic 数据与训练" %}}

{{% algo/input %}}
跨平台 GUI 轨迹数据集 $\mathcal{D}$, 错误合成规则 $\mathcal{R}$, GPT-4o 标注器, backbone VLM $\pi_\theta$.

{{% algo/output %}}
GUI 批评模型 $M_{\mathrm{critic}}$.

1. 从成功轨迹中抽取正样本:
   $$
   x_t=(g,m_t,o_t,a_t),\quad j_t=\mathrm{Yes}
   $$
2. 对正样本应用错误合成规则 $\mathcal{R}$, 构造四类负样本:
   $$
   \mathrm{OF},\mathrm{IESR},\mathrm{MTT},\mathrm{IEL}
   $$
3. 对每个负样本注入错误类型和错误原因, 交给 GPT-4o 生成 rationale $r_t$.
4. 丢弃 GPT-4o 判断和构造标签冲突的样本.
5. 用正负样本做 SFT, 同时学习 reason 和 judgment:
   $$
   \mathcal{L}_{\mathrm{SFT}}=
   -\mathbb{E}_{(x,r,j)\sim D}
   \left[
   \log P_\theta(r|x)+\log P_\theta(j|x,r)
   \right]
   $$
6. 在 SFT 模型上做 CP-GRPO, 用 accuracy、format 和 consistency reward 继续优化.
7. 得到 OS-Oracle-7B.

{{% /algo %}}

### CP-GRPO

OS-Oracle 的训练分两阶段. 第一阶段是 SFT, 让 Qwen2.5-VL-7B-Instruct 学会输出 reason 和 Yes / No 判断. 第二阶段是 Consistency-Preserving GRPO (CP-GRPO).

作者观察到普通 GRPO 会出现一个很危险的问题: 推理和最终判断不一致. 比如理由明明说动作正确, 最后一行却输出 No; 或者理由指出动作无效, 最后却输出 Yes. 因此 CP-GRPO 在常规准确性奖励和格式奖励之外, 加了一个一致性奖励:

$$
R(x_i,\hat{r}_i,\hat{j}_i) =
\alpha R_{\mathrm{acc}}
+\beta R_{\mathrm{format}}
+\gamma R_{\mathrm{consistency}}
$$

论文中 $\alpha=0.9,\beta=0.05,\gamma=0.05$. 关于一致性的判断先用词典做规则分类. 正向词典包括 `relevant`, `valid`, `align with` 等, 负向词典包括 `incorrect`, `not aligned with`, `error` 等. 如果规则无法判断, 再用 Qwen3-8B 根据推理生成判断.

![OS-Oracle](https://arxiv.org/html/2512.16295v1/x2.png)

## Continual GUI Agents

论文 {{<cite Continual-GUI-Agents full>}} 讨论的是 GUI grounding 时, 在静态环境训练的模型遇到新的域性能下降的问题. 作者把持续 GUI grounding 分成按平台顺序到来 (Domain-in-flux) 和按分辨率顺序到来 (Resolution-in-flux) 两个场景. 正常来说把所有数据混在一起训练, Continual GUI Agent 则要求模型按顺序学习新分布, 同时尽量保留旧能力.

### 问题设定

GUI grounding 可以写成:

$$
b^p=f_\theta(s,i)
$$

其中 $s$ 是 GUI 截图, $i$ 是文本指令, $b^p=[x_1^p,y_1^p,x_2^p,y_2^p]$ 是预测 bounding box. 持续学习任务序列有两类:

$$
T_D=\{t_1^d,t_2^d,\ldots,t_n^d\}
$$

表示不同 domain 的任务序列; 以及:

$$
T_R=\{t_1^r,t_2^r,\ldots,t_n^r\}
$$

表示不同分辨率的任务序列.

标准 RFT 会要求预测框和真值框匹配. 问题是这种 reward 主要优化当前任务分布, 容易让模型过拟合当前坐标和当前元素尺度.

### GUI-AiF

GUI-AiF 在 GRPO/RFT 的 reward 里加两个项:

1. Anchoring Point Reward in Flux (APR-iF): 鼓励候选预测中心点多样化.
2. Anchoring Region Reward in Flux (ARR-iF): 鼓励候选预测区域尺度和形状多样化.

{{% algo "GUI-AiF" %}}

{{% algo/input %}}
按顺序到来的 GUI 任务 $T=\{t_1,\ldots,t_n\}$, 策略 $\pi_\theta$, 参考策略 $\pi_{\mathrm{ref}}$, 真值 $b^{gt}$, 每条指令采样数 $N$.

{{% algo/output %}}
持续更新后的 GUI 定位策略 $\pi_\theta$.

1. 对当前任务 $t_k$ 中的每条样本 $(s,i,b^{gt})$, 从 policy 采样 $N$ 个预测框:
   $$
   \{b_1^p,\ldots,b_N^p\}\sim\pi_\theta(\cdot|s,i)
   $$
2. 根据预测框和真值框计算基础 reward, 得到 GRPO advantage $A_t$.
3. 计算每个预测框中心点:
   $$
   c_i^p=
   \left(
   \frac{x_{1,i}^p+x_{2,i}^p}{2},
   \frac{y_{1,i}^p+y_{2,i}^p}{2}
   \right)
   $$
   以及中心点均值:
   $$
   \bar{c}^p=\frac{1}{N}\sum_{j=1}^N c_j^p
   $$
   用中心点方差得到 APR-iF:
   $$
   R_p=\frac{1}{N}\sum_{i=1}^{N}\|c_i^p-\bar{c}^p\|^2
   $$
4. 把每个预测框建模为高斯:
   $$
   b_i^p\rightarrow \mathcal{N}_i(\mu_i,\Sigma_i)
   $$
   其中 $\mu_i$ 是框中心, $\Sigma_i$ 与框宽高相关. 对任意两个预测区域, 计算 Bhattacharyya distance:
   $$
   D_B(\mathcal{N}_i,\mathcal{N}_j)=
   \frac{1}{8}(\mu_i-\mu_j)^T\Sigma_{\mathrm{avg}}^{-1}(\mu_i-\mu_j)
   +\frac{1}{2}\ln
   \frac{\det(\Sigma_{\mathrm{avg}})}
   {\sqrt{\det(\Sigma_i)\det(\Sigma_j)}}
   $$
   $$
   \Sigma_{\mathrm{avg}}=\frac{\Sigma_i+\Sigma_j}{2}
   $$
   对所有候选框两两取平均, 得到 ARR-iF:
   $$
   R_r=\frac{2}{N(N-1)}
   \sum_{i=1}^{N-1}\sum_{j=i+1}^{N}
   D_B(\mathcal{N}_i,\mathcal{N}_j)
   $$
5. 合成 GUI-AiF reward:
   $$
   R_{\mathrm{AiF}}=\alpha R_p+\gamma R_r
   $$
6. 用 $A_t+R_{\mathrm{AiF}}$ 更新 policy, 同时加入 KL 约束避免遗忘:
   $$
   J(\theta)=
   \mathbb{E}_{\tau\sim\pi_\theta}
   \left[
   r_t(\theta)(A_t+R_{\mathrm{AiF}})
   -\beta D_{\mathrm{KL}}(\pi_{\mathrm{ref}}(\cdot|s_t)\|\pi_\theta(\cdot|s_t))
   \right]
   $$
7. 训练完当前任务后, 顺序进入下一个 domain 或 resolution.

{{% /algo %}}

![GUI-AiF](https://arxiv.org/html/2601.20732v4/x2.png)

## WebSynthesis

论文 {{<cite WebSynthesis full>}} 讨论 Web agent 的轨迹合成. 真实网页环境既贵又不稳定, 直接靠在线交互收集轨迹成本高, 也很难复现和调试. WebSynthesis 训练一个世界模型来模拟 WebUI 的下一步状态, 再用蒙特卡洛搜索在这个虚拟环境里搜索轨迹. 目标是离线合成高质量训练轨迹. 这些轨迹随后用于 SFT 一个策略 agent.

WebSynthesis 把 web navigation 写成 POMDP. 观察 $o_t$ 使用 accessibility tree (A11y) 表示, 动作空间包括 `click`, `type`, `hover`, `scroll`, `goto`, `go_back`, `stop`. Policy agent $\pi$ 根据用户任务 $q$ 和当前观察生成动作 $a_t$, world model $\omega$ 根据当前观察和动作预测下一步观察:

$$
o_t\sim \omega_\theta(o_t|o_{t-1},a_t)
$$

过程奖励模型 $\gamma$ 根据状态、动作和用户目标评估当前部分轨迹质量. 搜索目标是找到总奖励最高的动作序列:

$$
\arg\max_{a_0,\ldots,a_T}\sum_{t=0}^{T}\gamma_\theta(o_t,a_t)
$$

### TextUI warm-up

WebSynthesis agent 主要看 A11y / DOM / HTML 这类文本化网页状态. 论文认为, 轨迹级训练之前, 模型必须先学会理解 TextUI 的结构, 构造了三类基础理解数据:

| Lesson | Category | Scale | 目标 |
| :--- | :--- | ---: | :--- |
| stage 1 | Dense Captioning | 2k | 理解 TextUI 的整体语义 |
| stage 2 | Element Functionality | 6k | 理解具体 UI 元素的功能 |
| stage 3 | State Transition Prediction | 7k | 预测动作导致的页面状态变化 |

![WebSynthesis](https://arxiv.org/html/2507.04370v1/extracted/6599680/image/class1.jpg)

### WebMCTS

WebSynthesis 的第二阶段是 MCTS. 搜索树中的每个节点代表一个动作及其由世界模型预测出的下一状态, 节点保存三类信息: 预测观察 $o_{t+1}$、过程奖励 $v_C$、访问次数 $n_C$.

{{% algo "WebSynthesis" %}}

{{% algo/input %}}
用户任务 $q$, 初始观察 $o_0$, policy agent $\pi$, 世界模型 $\omega$, process reward model $\gamma$, 搜索预算 $B$, 每次扩展的候选动作数 $K$.

{{% algo/output %}}
Web action tree $\mathcal{T}$, 高价值轨迹 $\tau_{\mathrm{val}}$, 回溯轨迹 $\tau_{\mathrm{roll}}$.

1. 初始化搜索树根节点 $C_0=(o_0,\emptyset)$.
2. 对第 $b=1,\ldots,B$ 次搜索迭代, 从根节点开始做 UCB 选择. 对子节点 $C$:
   $$
   U_C=v_C+\epsilon\sqrt{\frac{\ln n_P}{n_C}}
   $$
   其中 $n_P$ 是父节点访问次数, $n_C$ 是当前节点访问次数, $\epsilon$ 控制探索强度.
3. 选择 $U_C$ 最大的子节点, 直到到达需要扩展的节点.
4. 在该节点状态 $o_t$ 上, 用 policy agent 采样至少 $K=3$ 个候选动作:
   $$
   a_t^{(1)},\ldots,a_t^{(K)}\sim\pi(\cdot|o_t,q)
   $$
5. 对每个候选动作, 用世界模型预测下一步观察:
   $$
   o_{t+1}^{(k)}\sim \omega(o_{t+1}|o_t,a_t^{(k)})
   $$
   如果不同分支到达同一 URL, 使用 URL 哈希表复用已经生成的页面状态, 减少不一致和重复生成.
6. 用过程奖励模型评估新节点:
   $$
   v_C=\gamma(o_{t+1},a_t,q)
   $$
7. 从新节点向祖先回传 value, 用访问次数加权平均更新:
   $$
   n_C\leftarrow n_C+1,\quad
   v_C\leftarrow
   \frac{\sum_i n_{C_i}v_{C_i}}{\sum_i n_{C_i}}
   $$
8. 重复搜索后得到完整 web action tree $\mathcal{T}$.
9. 对 $\mathcal{T}$ 做剪枝: 用 GPT-4 删除重复或语义近似的冗余动作节点, 并把子节点合并回父节点.
10. 以节点值 $v_C$ 为标准, DFS 找到超过阈值的高价值节点, 从该节点回溯到根节点, 得到高价值轨迹 $\tau_{\mathrm{val}}$.
11. 对高价值的中间节点 $C$, 找到同父节点 $P$ 下的失败兄弟节点集合 $S$. 用 GPT-4 生成反思和 `go_back` 修正, 构造回溯轨迹 $S\rightarrow P\rightarrow C$.
12. 返回 $\tau_{\mathrm{val}}$ 和 $\tau_{\mathrm{roll}}$ 作为数据.

{{% /algo %}}

如此, 一次 MCTS 不只产出一条成功轨迹, 还会产出一棵包含多条失败分支和恢复路径的树. 因此训练数据里既有正确路径, 也有做错后怎么退回.

![WebSynthesis](https://arxiv.org/html/2507.04370v1/extracted/6599680/image/webMCTS_02.jpg)

### 实验

实验使用 Qwen2.5-7B-Instruct 作为 policy agent 和世界模型的基线模型, GPT-4 作为 MCTS 的 process reward model. 训练都是 LoRA fine-tuning. 评测在 WebArena-Lite 的 165 个 test cases 上进行, 输入统一使用 A11y 文本状态.

主结果如下:

| Model | Data | Pass@1 Overall | Pass@3 Overall |
| :--- | :--- | ---: | ---: |
| Qwen2.5-7B-Instruct | - | 2.24 | - |
| LLaMA3.1-8B-Instruct | - | 5.97 | - |
| GPT-4 (CoT) | - | 13.58 | - |
| AgentTrek-7B | 20k tutorial-guided trajectories | 9.70 | 11.94 |
| OS-Genesis-7B | 7.4k real trajectories | 11.19 | 18.66 |
| WebSynthesis-7B | 4k synthetic trajectories | 14.93 | 20.15 |

## SE-GA

论文 {{<cite SE-GA full>}} 讨论的是另一条 GUI agent 自进化路线, 把重点放在记忆: 测试时用层次化记忆支持长程决策, 再把测试时收集到的高质量交互经验重新训练回 policy 参数中.

SE-GA 的总体设计由两部分组成:

1. Test-Time Memory Extension (TTME): 测试时组织和检索层次化记忆, 为每一步动作决策提供上下文.
2. Memory-Augmented Self-Evolution (MASE): 把 TTME 收集到的交互数据转成训练信号, 更新 policy 本身.

### TTME: 测试时记忆扩展

SE-GA 把 GUI navigation 写成 POMDP $\langle S,A,O,T,R,\gamma\rangle$. 在第 $t$ 步, agent 从 GUI 环境中得到图像观察 $o_t\in O$, 接收用户任务 $Q$, 同时读取从记忆库检索出来的结构化记忆 $M_{\mathrm{retrieved}}$. 因此 policy 的输入不是单独的当前截图, 而是:

$$
x_t=(o_t,Q,M_{\mathrm{retrieved}})
$$

然后由策略模型生成动作:

$$
a_t\sim\pi_\theta(a_t|x_t)
$$

这里的关键是 $M_{\mathrm{retrieved}}$ 怎么来. TTME 维护一个层次化记忆库:

$$
\mathcal{M}=(M^{\mathrm{EPI}},M^{\mathrm{SEM}},M^{\mathrm{EXP}})
$$

**Episodic memory** 是当前任务内部的短期工作记忆. 它记录 agent 已经执行过的状态转移, 并用固定长度窗口 $H$ 截断:

$$
C_t^{\mathrm{epi}}=[m_k]_{k=\epsilon}^{t-1},
\quad
\epsilon=\max(1,t-H)
$$

**Semantic memory** 是可迁移的抽象交互规则. 每条规则是一个文本描述 $d_i$ 加上对应的向量 key:

$$
m_i^{\mathrm{sem}}=\langle k_i^{\mathrm{sem}},d_i\rangle,
\quad
k_i^{\mathrm{sem}}=\phi(Q_{\mathrm{hist}})
$$

其中 $d_i$ 是规则文本, 例如“访问个人订单历史通常需要先登录”; $\phi(\cdot)$ 是文本 embedding 函数, $Q_{\mathrm{hist}}$ 是产生这条规则的历史任务或历史指令. 给定当前任务 $Q$, TTME 用余弦相似度检索相关规则:

$$
S^{\mathrm{sem}}(Q,m_i^{\mathrm{sem}})=
\frac{\phi(Q)\cdot k_i^{\mathrm{sem}}}
{|\phi(Q)||k_i^{\mathrm{sem}}|}
$$

然后取 Top-K 规则描述聚合成 $C^{\mathrm{sem}}$. 这类记忆解决的是“这类 GUI 任务通常遵循什么交互逻辑”.

**Experiential memory** 是历史任务的可复用执行经验. 每个 entry 包含原始轨迹、轨迹反思摘要, 以及两个检索 key:

$$
m_i^{\mathrm{exp}}=
\langle
\tau_i,
g(\tau_i),
k_i^{\mathrm{intent}},
k_i^{\mathrm{task}}
\rangle
$$

其中 $\tau_i$ 是历史交互轨迹, $g(\tau_i)$ 是 agent 对这条轨迹生成的反思总结, $k_i^{\mathrm{intent}}$ 表示任务意图, $k_i^{\mathrm{task}}$ 表示和 GUI 状态相关的视觉/任务特征. 检索时同时考虑当前任务文本和屏幕是否相似:

$$
S^{\mathrm{exp}}(Q,o_t)=
\lambda\mathrm{Sim}(\phi(Q),k_i^{\mathrm{intent}})
+(1-\lambda)\mathrm{Sim}(\psi(o_t),k_i^{\mathrm{task}})
$$

其中 $\psi(\cdot)$ 是视觉编码器, $\lambda$ 是平衡系数. TTME 取 Top-K entry 的 $g(\tau_i)$ 作为 $C^{\mathrm{exp}}$, 放进当前 step 的上下文. 这类记忆解决的是“以前遇到类似任务/界面时, 哪条策略成功过”.

最终, 当前 step 的记忆上下文可以理解成:

$$
M_{\mathrm{retrieved}}=
C_t^{\mathrm{epi}}\cup C^{\mathrm{sem}}\cup C^{\mathrm{exp}}
$$

也就是说, episodic memory 负责短期连续性, semantic memory 负责抽象规则, experiential memory 负责复用成功经验. TTME 同时也是一个动态 buffer: agent 在在线环境中交互时, 会不断记录动作前截图、动作、动作后截图和对应记忆; 成功轨迹及其反思摘要会进入 experiential memory, 后续再被 MASE 用来训练 policy.

### MASE: 把记忆写回 policy

TTME 本身是非参数记忆, 能在测试时变强, 但也会带来两个问题: 记忆库越积越大, 检索成本上升; 经验如果只存在外部 memory 里, policy 本身仍然是静态的. MASE 的目标就是把这些测试时经验编码回模型参数.

{{% algo "SE-GA: Memory-Augmented Self-Evolution" %}}

{{% algo/input %}}
GUI 环境 $\mathcal{E}$, 初始 policy $\pi_\theta$, 层次记忆库 $\mathcal{M}=(M_{\mathrm{epi}},M_{\mathrm{sem}},M_{\mathrm{exp}})$, 任务集合 $\mathcal{Q}$, 每轮交互预算 $B$.

{{% algo/output %}}
更新后的 GUI policy $\pi_{\theta'}$ 和扩展后的记忆库 $\mathcal{M}'$.

1. 对每个任务 $Q\in\mathcal{Q}$, 初始化 episodic memory.
2. 在第 $t$ 步读取当前截图 $o_t$, 从三类记忆中检索上下文:
   $$
   M_{\mathrm{retrieved}}=
   C_t^{\mathrm{epi}}\cup C^{\mathrm{sem}}\cup C^{\mathrm{exp}}
   $$
3. Episodic memory 保留最近 $H$ 步转移:
   $$
   C_t^{\mathrm{epi}}=[\langle o_k,a_k,o_{k+1}\rangle]_{k=\max(1,t-H)}^{t-1}
   $$
4. Semantic memory 根据任务指令做 embedding 检索:
   $$
   S^{\mathrm{sem}}(Q,m_i)=
   \frac{\phi(Q)\cdot k_i^{\mathrm{sem}}}
   {|\phi(Q)||k_i^{\mathrm{sem}}|}
   $$
   取 Top-K 规则描述组成 $C^{\mathrm{sem}}$.
5. Experiential memory 同时考虑任务意图和当前截图:
   $$
   S^{\mathrm{exp}}(Q,o_t)=
   \lambda\mathrm{Sim}(\phi(Q),k_i^{\mathrm{intent}})
   +(1-\lambda)\mathrm{Sim}(\psi(o_t),k_i^{\mathrm{task}})
   $$
   取 Top-K 轨迹反思摘要 $g(\tau_i)$ 组成 $C^{\mathrm{exp}}$.
6. 将 $(o_t,Q,M_{\mathrm{retrieved}})$ 输入 policy, 生成动作 $a_t$, 在环境中执行并记录转移 $\langle o_t,a_t,o_{t+1}\rangle$.
7. 如果任务成功, 把完整轨迹 $\tau$ 和反思摘要 $g(\tau)$ 写入 experiential memory.
8. 如果完整任务失败, 使用 Hindsight Goal-Shifting: 若某个前缀轨迹 $\tau_{0:k}$ 实际完成了一个有效子目标 $g'$, 则把它重标为成功样本:
   $$
   D_{\mathrm{GS}}=
   \{(\tau_{0:k},g')\mid \mathrm{Verify}(\tau_{0:k},g')=1\}
   $$
9. 构造 MASE 训练集: $D_{\mathrm{total}}=D_{\mathrm{ground}}\cup D_{\mathrm{evolve}}$.
10. 对 $D_{\mathrm{ground}}$ 做行为克隆, 让模型保持基础定位和动作格式能力: $$
   \mathcal{L}_{\mathrm{SFT}}(\theta)=
   -\mathbb{E}_{(x,y)\sim D_{\mathrm{ground}}}
   \frac{1}{|y|}\sum_t\log\pi_\theta(y_t|o_t,Q,M,y_{\lt t}) $$
11. 对 $D_{\mathrm{evolve}}$ 做 GRPO 风格自进化训练. 奖励为: $$ R_{\mathrm{total}}=w_fR_{\mathrm{format}}+w_aR_{\mathrm{acc}} $$
12. 得到更新后的 policy $\pi_{\theta'}$, 并进入下一轮 TTME 交互和 MASE 训练.

{{% /algo %}}

![SE-GA](https://arxiv.org/html/2605.16883v1/x1.png)

## CoAdapt-GUI

论文 {{<cite CoAdaptGUI full>}} 走的是另一条路. 如果 SE-GA 重点是把历史记忆写回 policy, CoAdapt-GUI 重点是把“可迁移 workflow context”和“可更新 policy”分成两个测试时状态, 在未见过的 GUI 应用上同时做自适应. 它关注的不是 source-side 预训练能否泛化, 而是 agent 在遇到一个全新 app 之后, 能否只靠 target rollouts 和 reward 继续修正自己的流程知识和动作策略.

这篇文章的关键判断是: 未见应用的失败不只来自动作没选对, 也来自 workflow 先验不对. 一个 agent 可能已经知道“搜索、提交、返回”这些动作怎么执行, 但不知道该 app 的完成条件、失败恢复方式和哪些步骤属于可迁移流程. 所以 CoAdapt-GUI 把 adaptation 拆成两条耦合但不同步的通道:

1. workflow context adaptation: 维护一个结构化 workflow state, 只保留可迁移的程序、失败模式和验证条件.
2. policy adaptation: 在 frozen VLM 上更新一个轻量 LoRA adapter, 让动作预测更贴合当前 app 和当前 context.

### 核心框架

CoAdapt-GUI 把 target-side 状态写成两部分. 一部分是不可变的 source workflow context $M_0(q)$, 另一部分是由 target rollouts 逐步构造出来的 target-grounded state $M_t^{\mathrm{tgt}}$. 当前任务 $q$ 的 workflow state 可以理解成:

$$
M_t(q) = (M_0(q), M_t^{\mathrm{tgt}})
$$

渲染后的 context 记作:

$$
C_t(q)=\mathrm{Render}(M_t(q), q)
$$

policy 在每一步不只看当前 observation $o_k$ 和 history $h_k$, 还看这个 rendered context:

$$
u_k \sim \pi_{\theta_t}(\cdot \mid q, o_k, h_k, C_t(q))
$$

workflow entry 用一个四元组表示:

$$
w=\langle c,P,F,V\rangle
$$

其中 $c$ 是适用条件, $P$ 是抽象 procedure, $F$ 记录 failure / recovery conditions, $V$ 是 completion checks. 这比普通 prompt memory 更细, 因为它把“什么时候适用”“怎么做”“错了怎么办”“怎么判定完成”拆开了.

source side 先把轨迹拆成两层状态:

- app-bound screen-transition state: 记录 concrete screens、action-conditioned transitions、visible cues 和 resource-level information;
- transferable workflow state: 只保留 app-agnostic 的 procedure / failure / verification 信息.

为了防止 source detail 污染 unseen app, CoAdapt-GUI 还定义了 eligibility predicate `Eligible_tr(w)`. 包含 app 名、package / resource identifier、具体 widget label、坐标、task-instance value 等内容的 entry 会被过滤掉. 通过验证的 transferable entry 才会被 consolidate 成 source library `L_src`, 再按类别检索得到 `M_0(q) = Retrieve(L_src, q)`. 如果 target 属于 source pool 里没有覆盖的 functional category, 初始化就直接是 empty prior, 不强行迁移无关知识.

### 联合自适应

CoAdapt-GUI 的训练是 test-time adaptation, 不是离线再训练. 在每一轮, controller 选择一个 adaptation task 和若干已经 materialized 的 context variant, 然后收集 matched rollouts:

$$
D_t=\{(\tau_j,r_j,\kappa_j,z_j)\}_{j=1}^{N_t}
$$

其中 $\kappa_j$ 标识产生这条轨迹的 context variant, $z_j$ 是 reset identity. 同一批 rollout 同时喂给 context branch 和 policy branch, 但两者更新频率不同. Context branch 用 task reward 更新 TrueSkill 风格的 variant rating, 再让 frozen reflector 根据成功 / 失败 trace 提出 typed workflow revision; policy branch 只在同一 task-context group 内做 relative credit assignment.

{{% algo "CoAdapt-GUI: Test-Time Context-Policy Adaptation" %}}

{{% algo/input %}}
source workflow library $L_{\mathrm{src}}$, initial policy $\theta_0$, adaptation tasks $Q_{\mathrm{adapt}}$, frozen reflector, interaction budget $B$.

{{% algo/output %}}
frozen workflow state $M^\star$ 和 policy parameters $\theta^\star$.

1. 从 $L_{\mathrm{src}}$ 检索得到 $M_0(q)$, 初始化 target-grounded state $M_t^{\mathrm{tgt}} \leftarrow \emptyset$, policy $\theta \leftarrow \theta_0$, buffer $B \leftarrow \emptyset$.
2. 进入 target adaptation loop, 选择一个任务 $q \in Q_{\mathrm{adapt}}$ 和若干已 materialized 的 context variants.
3. 在受控 reset 条件下收集 matched rollouts:
   $$
   D_t=\{(\tau_j,r_j,\kappa_j,z_j)\}_{j=1}^{N_t}
   $$
4. 对当前批次中的 context variants, 根据 rewards 更新 rating; 同时把 traces 交给 frozen reflector, 生成 typed workflow revision.
5. 如果 revision 通过 schema、provenance 和 lint checks, 将其加入候选 population, 供后续轮次继续评估.
6. 把同一批 trajectories 放入 policy buffer $B$. 仅当 $B$ 中存在非退化 task-context group 时, 才触发 LoRA update.
7. 对每个 group $G(q,\kappa)$ 计算 group-relative advantage:
   $$
   A_j=\frac{r_j-\bar r_G}{s_G},\quad
   \bar r_G=\frac{1}{|G|}\sum_{i\in G}r_i
   $$
   其中 $s_G$ 是组内标准化因子.
8. 对 trajectory 的 action-generation units 取平均 log-probability:
   $$
   \ell_j(\theta)=\frac{1}{|\tau_j|}\sum_m \log \pi_\theta(u_{j,m}\mid x_{j,m})
   $$
9. 用 group-relative objective 更新 LoRA adapter:
   $$
   \mathcal{L}_{\mathrm{policy}}=
   -\frac{1}{|B_{\mathrm{act}}|}
   \sum_{j\in B_{\mathrm{act}}}A_j\,\ell_j(\theta)
   +\beta R(\theta;\pi_{\mathrm{anchor}})
   $$
10. 清空 buffer, 继续下一轮 adaptation.
11. 交互预算耗尽后, 选择 highest-rated validated workflow state 作为 $M^\star$, 并冻结 $M^\star$ 与 $\theta^\star$.

{{% /algo %}}

我觉得这篇最值得注意的地方是, 它把“context 更新”和“policy 更新”硬拆成两个状态. 这比把 workflow 直接塞进 prompt 更稳, 因为 reward 的变化不再只被解释成 policy 变好了, 而是先看 context 是否真的更合理. 代价是系统复杂度明显更高, 还依赖 reset 条件、任务分组和 reward 质量, 所以它更像一个严格控制实验里的 TTA 框架, 而不是随时可部署的通用技巧.

### 实验

CoAdapt-GUI 在两个 unseen-app 设置上评测. 第一个是 AndroidWorld-Generalization, 关注 unseen app 中的 new task instances; 第二个是 AndroidWorld Plus, 进一步把 adaptation 和 evaluation 的 task templates 也分开, 测试对 unseen task types 的迁移.

主要结果如下:

| Method | Config | Setting 1 SR | Setting 2 Shared | Setting 2 Novel | Setting 2 Overall |
| :--- | :--- | ---: | ---: | ---: | ---: |
| Base Policy | no TTA | 27.10 | 47.2 | 29.4 | 38.6 |
| Static Context Transfer | static context | 28.75 | 56.5 | 29.4 | 43.3 |
| Policy-Only TTA | policy only | 37.50 | 53.7 | 25.5 | 40.0 |
| Context-Only TTA | context only | 35.00 | 63.9 | 31.4 | 48.1 |
| CoAdapt-GUI | context + policy | 45.00 | 70.4 | 34.3 | 52.9 |

这里最重要的不是单个数字, 而是对照关系. 在 Setting 1 里, 只调 policy 能超过 static context, 但 context-only 也很强; joint adaptation 进一步把 SR 推到 45.0. 在 AndroidWorld Plus 里, Policy-Only TTA 甚至比 Base Policy 还低, 说明仅修正动作策略在没有合适 workflow prior 时并不稳. 相比之下, Context-Only TTA 已经能把 overall SR 提到 48.1, joint 之后再到 52.9.

作者还给了一个很有代表性的信号: 在一条 Chrome adaptation trace 里, 前 11 轮所有 variant 的 reward 都是 0, 直到第 12 轮 evolved variant 才出现平均 reward 0.25. 这说明 workflow evolution 的价值不只是“更长的 prompt”, 而是能把原本看不见的成功信号挖出来, 进而给 policy 学习提供更有区分度的轨迹.

### 局限性

CoAdapt-GUI 的第一个限制是 context / policy 的联动依赖严格的 matched rollout protocol. 如果 reset 不稳定、reward 很噪, 那么 context 的 rating 和 policy 的 advantage 都会变得很脆.

第二, transferable workflow 仍然可能残留 source 偏见. 作者已经用 schema、provenance 和 lint checks 去掉 app-bound 内容, 但只要 source 经验本身不够抽象, 迁移到 unseen app 还是会有负转移.

第三, 这套方法很吃实验控制. 它需要冻结 backbone、分离 adaptation / evaluation task、管理 context population、清空 buffer, 这些都让系统更像一个严谨的在线研究框架, 而不是轻量插件式方案. 论文也承认, 在更开放的部署环境里, 延迟、危险操作和持续累积更新都会是问题.

总体上, CoAdapt-GUI 不是在讲“再多记一点 prompt”, 而是在讲“把 workflow knowledge 当成可以进化的状态”. 这点和 SE-GA 很像, 但它更强调在 unseen application 上, 先把 context 修对, 再让 policy 跟着 context 一起动.
