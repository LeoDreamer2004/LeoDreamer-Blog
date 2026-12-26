---
title: 论文阅读 - Equiformer
description: "大风车再怎么转它也是风车"
image: cover.png
date: 2026-10-23
slug: paper-reading/equiformer
categories:
    - 论文
    - 计算机
    - 材料学
    - 数学
tags:
    - AI4Science
    - GNN
    - Transformer
materials:
    - text: "Equiformer: Equivariant Graph Attention Transformer for 3D Atomistic Graphs"
      url: <https://arxiv.org/abs/2206.11990v2>
      alias: Equiformer
    - text: "EquiformerV2: Improved Equivariant Transformer for Scaling to Higher-Degree Representations"
      url: <https://arxiv.org/abs/2306.12059v3>
      alias: EquiformerV2
    - text: "EquiformerV3: Scaling Efficient, Expressive, and General SE(3)-Equivariant Graph Attention Transformers"
      url: <https://arxiv.org/abs/2604.09130v1>
      alias: EquiformerV3
    - text: "Equiformer 官方代码"
      url: <https://github.com/atomicarchitects/equiformer>
      alias: Equiformer-Code
    - text: "EquiformerV2 官方代码"
      url: <https://github.com/atomicarchitects/equiformer_v2>
      alias: EquiformerV2-Code
    - text: "EquiformerV3 官方代码"
      url: <https://github.com/atomicarchitects/equiformer_v3>
      alias: EquiformerV3-Code
references:
    - author: "Passaro and Zitnick, 2023"
      text: "Passaro, S., and Zitnick, C. L. Reducing SO(3) Convolutions to SO(2) for Efficient Equivariant GNNs. International Conference on Machine Learning, 2023. arXiv:2302.03655."
      alias: eSCN
    - author: "Xie et al., 2025"
      text: "Xie, Y., Daigavane, A., Kotak, M., and Smidt, T. The Price of Freedom: Exploring Expressivity and Runtime Tradeoffs in Equivariant Tensor Products. International Conference on Machine Learning, 2025. arXiv:2506.13523."
      alias: Price-of-Freedom
    - author: "Fu et al., 2025"
      text: "Fu, X., Wood, B. M., Barroso-Luque, L., Levine, D. S., Gao, M., Dzamba, M., and Zitnick, C. L. Learning Smooth and Expressive Interatomic Potentials for Physical Property Prediction. International Conference on Machine Learning, 2025. arXiv:2502.12147."
      alias: eSEN
    - author: "Joshi et al., 2023"
      text: "Joshi, C. K., Bodnar, C., Mathis, S. V., Cohen, T., and Liò, P. On the Expressive Power of Geometric Graph Neural Networks. International Conference on Machine Learning, 2023."
      alias: Geometric-Expressivity
    - author: "Liao et al., 2024"
      text: "Liao, Y.-L., Smidt, T., Shuaibi, M., and Das, A. Generalizing Denoising to Non-Equilibrium Structures Improves Equivariant Force Fields. arXiv:2403.09549, 2024."
      alias: DeNS
    - author: "Shazeer, 2020"
      text: "Shazeer, N. GLU Variants Improve Transformer. arXiv:2002.05202, 2020."
      alias: SwiGLU
---

Equiformer 系列研究如何把 Transformer 用于三维原子图. 它先规定特征在旋转下应当怎样变化, 再设计与这一变化规律相容的注意力、线性层、激活和归一化.

| 论文 | 主要问题 | 方法主线 |
| --- | --- | --- |
| Equiformer, ICLR 2023 | 如何在 Transformer 中保留三维几何对称性? | 不可约表示 + 等变算子 + MLP 注意力与非线性消息 |
| EquiformerV2, ICLR 2024 | 如何高效使用更高阶的表示? | 局部坐标系中的 $SO(2)$ 卷积 + 配套激活和归一化 |
| EquiformerV3, 2026 年预印本 | 如何兼顾计算效率、表达能力与势能面的平滑性? | 合并归一化 + 平滑截断注意力 + SwiGLU-$S^2$ |

以下来看看三篇论文.

## 数学背景

### 原子图与对称性

设一个系统由 $n$ 个原子组成, 原子种类为 $Z=(z_1,\ldots,z_n)$, 坐标为 $X=(r_1,\ldots,r_n)$, 其中 $r_i\in\mathbb R^3$. 若两原子的距离小于截断半径 $r_c$, 就连接一条边. 记

$$
r_{ij}=r_j-r_i,\qquad d_{ij}=\|r_{ij}\|,\qquad
\hat r_{ij}=\frac{r_{ij}}{d_{ij}}.
$$

以下默认相连原子不重合, 即 $d_{ij}>0$. 使用相对位置后, 将所有坐标加上同一个平移 $t$ 不会改变输入的几何信息. 剩下的关键是旋转.

{{% def %}}

三维旋转群为

$$
SO(3)=\{R\in\mathbb R^{3\times3}:R^\top R=I,\ \det R=1\}.
$$

加入平移得到 $SE(3)=\mathbb R^3\rtimes SO(3)$, 作用为 $r\mapsto Rr+t$. 若允许 $\det R=-1$ 的正交变换, 则得到 $O(3)$, 再加入平移得到 $E(3)$.

给定输入和输出空间上的群表示 $D_{\mathrm{in}}$、$D_{\mathrm{out}}$, 映射 $f$ **等变**是指

$$
f\bigl(D_{\mathrm{in}}(g)x\bigr)
=D_{\mathrm{out}}(g)f(x),\qquad \forall g\in G.
$$

若输出表示恒为单位映射, 则等变性退化为**不变性**.

{{% /def %}}

以能量和力为例, 合理的变换规律是

$$
E(Z,RX+t)=E(Z,X),\qquad
F_i(Z,RX+t)=R F_i(Z,X).
$$

此外, 重排原子编号不应改变系统能量, 每个原子的力则随编号一起重排. 共享的节点/边函数和对邻居求和可以实现这种置换对称性. 这里的图是空间邻接图, 不必等同于化学键图.

### 不可约表示与角向阶数

普通网络的每个特征通道通常都是标量. 等变网络允许特征携带非平凡的旋转规律. $SO(3)$ 的整数阶不可约表示由 $l=0,1,2,\ldots$ 标记, 对应空间 $V_l$ 的维数为 $2l+1$, 其变换矩阵记为 $D^{(l)}(R)$, 即 Wigner-$D$ 矩阵.

{{% block "不可约" %}}

如果一个表示空间可以分成两个更小的、在所有旋转下都各自封闭的子空间, 就可以分别处理它们. 不可约表示已经不能再这样分解.

在适当的实基下, $D^{(0)}(R)=1$, $D^{(1)}(R)$ 与普通三维旋转矩阵等价; $l=2$ 则可以表示 $3\times3$ 对称无迹矩阵的 5 个自由度, 即三维空间中的对称无迹二阶张量. 更高的 $l$ 对应更精细的角向变化.

{{% /block %}}

节点 $i$ 的特征空间写成

$$
\mathcal V=\bigoplus_{l=0}^{L} \left(\mathbb R^{C_l}\otimes V_l\right),
\qquad
x_i=\bigoplus_{l=0}^{L}x_i^{(l)}.
$$

其中 $L=L_{\max}$ 是最大表示阶数, $C_l$ 是该阶的通道数. 把每个通道视为一个列向量, 则

$$
x_{i,c}^{(l)}\in\mathbb R^{2l+1},\qquad
x_{i,c}^{(l)}\mapsto D^{(l)}(R)x_{i,c}^{(l)}.
$$

分量下标 $m=-l,\ldots,l$ 称为 order. **$l$、$m$ 和通道 $c$ 是三种不同的下标**. 若各阶通道数均为 $C$, 总维数为

$$
C\sum_{l=0}^{L}(2l+1)=C(L+1)^2.
$$

下文主要使用实正交表示, 因而 $D^{(l)}(R)^\top D^{(l)}(R)=I$. 在讨论角动量选择规则时会临时使用复球谐基, 并明确指出. 三篇主线在这里按 $SE(3)$ 来讨论.

### 球谐函数编码方向

球谐函数是单位球面 $S^2$ 上的一组正交基. 固定阶数后, 将 $2l+1$ 个函数组成向量 $Y^{(l)}(\hat r)$, 选择与表示一致的基约定, 有

$$
Y^{(l)}(R\hat r)=D^{(l)}(R)Y^{(l)}(\hat r).
$$

因此, 球谐函数可以把一个方向转换为具有已知旋转规律的特征. 举个例子: $l=0$ 是常数, $l=1$ 与方向分量成比例, $l=2$ 则可由

$$
\hat r\hat r^\top-\frac13 I
$$

这样的对称无迹矩阵表示. 因为

$$
(R\hat r)(R\hat r)^\top-\frac13 I
=R\left(\hat r\hat r^\top-\frac13 I\right)R^\top,
$$

它确实按张量规律旋转. 距离 $d_{ij}$ 用径向基编码, 方向 $\hat r_{ij}$ 用球谐函数编码, 二者提供互补的几何信息.

### 张量积与 Clebsch-Gordan 分解

不同 $l$ 的特征不能直接相加. 要让它们交互, 可以先作张量积, 再将结果分解回不可约表示:

$$
V_{l_1}\otimes V_{l_2}
\cong\bigoplus_{l_3=|l_1-l_2|}^{l_1+l_2} V_{l_3}.
$$

维数也相符:

$$
(2l_1+1)(2l_2+1)
=\sum_{l_3=|l_1-l_2|}^{l_1+l_2}(2l_3+1).
$$

具体的耦合由 Clebsch-Gordan (CG) 系数给出:

$$
h_{m_3}^{(l_3)}
=\sum_{m_1=-l_1}^{l_1}\sum_{m_2=-l_2}^{l_2}
C_{l_1m_1,l_2m_2}^{l_3m_3}
f_{m_1}^{(l_1)}g_{m_2}^{(l_2)}.
$$

记这一映射为 $T_{l_1,l_2}^{l_3}(f,g)$. 一组允许的 $(l_1,l_2,l_3)$ 称为一条耦合路径, 网络可为不同路径赋予可学习权重.

{{% thm "CG 耦合保持等变性" %}}

若 $f$、$g$ 分别按 $D^{(l_1)}$、$D^{(l_2)}$ 变换, 则

$$
T_{l_1,l_2}^{l_3}\bigl(D^{(l_1)}(R)f,D^{(l_2)}(R)g\bigr)
=D^{(l_3)}(R)T_{l_1,l_2}^{l_3}(f,g).
$$

{{% prf %}}

把 $T$ 看作从张量积空间到 $V_{l_3}$ 的线性投影 $C$. CG 系数满足交织关系

$$
C\bigl(D^{(l_1)}(R)\otimes D^{(l_2)}(R)\bigr)
=D^{(l_3)}(R)C.
$$

于是

$$
\begin{aligned}
T(D^{(l_1)}f,D^{(l_2)}g)
&=C\bigl[(D^{(l_1)}f)\otimes(D^{(l_2)}g)\bigr]\\
&=C(D^{(l_1)}\otimes D^{(l_2)})(f\otimes g)\\
&=D^{(l_3)}C(f\otimes g).
\end{aligned}
$$

因此, 耦合结果仍具有确定的旋转规律. 对同一输出阶数的多条路径作标量加权求和, 也保持等变性.

{{% /thm %}}

## Equiformer

{{<cite Equiformer full>}} 的核心是把 Transformer 内部的特征和算子都替换为等变版本, 然后加强注意力中的非线性消息传递.

![Equiformer 架构](./equiformer-architecture.png)

### 普通算子的问题

设一个线性映射 $W:\mathcal V\to\mathcal V'$ 要保持等变性, 必须对所有旋转满足

$$
W D_{\mathrm{in}}(R)=D_{\mathrm{out}}(R)W.
$$

对这些不可约表示应用 Schur 引理, 可知线性层只能在相同 $l$ 的通道之间混合, 对 $m$ 维度共享权重:

$$
y_{c,m}^{(l)}=\sum_{c'}W_{cc'}^{(l)}x_{c',m}^{(l)},
\qquad W=\bigoplus_l(W^{(l)}\otimes I_{2l+1}).
$$

若还有偏置 $b^{(l)}$, 就要求 $D^{(l)}(R)b^{(l)}=b^{(l)}$ 对所有 $R$ 成立. 当 $l>0$ 时不存在非零的旋转不变向量, 所以非标量分支不能随意加入偏置.

逐分量的 ReLU 同样有问题. 例如 $u=(1,-1,0)^\top$, 绕 $z$ 轴旋转 $180^\circ$ 后,

$$
\operatorname{ReLU}(Ru)=(0,1,0)^\top
\ne R\operatorname{ReLU}(u)=(-1,0,0)^\top.
$$

Equiformer 使用 **gate activation**: 让标量生成门控, 再乘到整个非标量向量上:

$$
y_c^{(l)}=\sigma(s_c)x_c^{(l)},\qquad l>0.
$$

由于 $s_c$ 旋转不变,

$$
\sigma(s_c)D^{(l)}(R)x_c^{(l)}
=D^{(l)}(R)\bigl[\sigma(s_c)x_c^{(l)}\bigr].
$$

这给出了非线性, 同时不改变向量应有的变换规律. 标量分支本身可使用 SiLU 等普通激活.

### 等变归一化

归一化也不能随意逐分量减均值. 对 $l>0$, 可以利用旋转保持范数这一事实. 例如定义

$$
s_l^2=\frac1{C_l}\sum_c\|x_c^{(l)}\|_2^2,
\qquad
y_c^{(l)}=\gamma_c^{(l)}\frac{x_c^{(l)}}{\sqrt{s_l^2+\epsilon}}.
$$

正交变换不改变 $s_l$, 所以归一化前后满足相同的旋转规律. 第一篇分别归一化不同 $l$; 标量分支采用普通 LN, 非标量分支不作均值平移, 也不加偏置.

后续版本使用的每阶 RMS 还包含 $1/(2l+1)$ 的分量平均. 这些阶数相关常数影响尺度, 但不影响上述等变性论证; 各版本究竟共享哪些统计量, 才是后面要讨论的结构变化.

### 把几何信息融入消息

给定目标节点 $i$ 和源节点 $j$, 先组合二者的内容特征:

$$
u_{ij}=W_{\mathrm{dst}}x_i+W_{\mathrm{src}}x_j.
$$

再将其与边方向的球谐特征耦合. 忽略通道下标, 这一过程可以写成

$$
f_{ij}^{(l_o)}
=\sum_{l_i,l_f}w_{l_i,l_f,l_o}(d_{ij})
T_{l_i,l_f}^{l_o}\left(u_{ij}^{(l_i)},Y^{(l_f)}(\hat r_{ij})\right),
$$

随后用等变线性层混合通道. $w(d_{ij})$ 由径向基和 MLP 生成, 因为距离不随旋转变化, 这些权重不会破坏等变性.

原文使用 **depth-wise tensor product (DTP)** 来降低参数和显存开销: 在每条选定路径中限制输入输出通道的连接, 再以线性层混合通道. 它类似深度可分离卷积的分解思想, 不等于计算所有通道对的完整张量积.

### MLP 注意力与非线性 value

从 $f_{ij}$ 中分出用于注意力的标量特征 $f_{ij,\mathrm{att}}^{(0)}$, 计算

$$
z_{ij}=a^\top\operatorname{LeakyReLU}\left(f_{ij,\mathrm{att}}^{(0)}\right),
\qquad
\alpha_{ij}=\frac{e^{z_{ij}}}{\sum_{k\in\mathcal N(i)}e^{z_{ik}}}.
$$

注意力权重是标量, 但不意味着它忽略方向. 例如高阶特征和球谐函数通过 $l\otimes l\to0$ 耦合后, 得到的标量可以包含相对角度信息. **旋转不变, 不等于对几何结构不敏感.**

另一个分支对包含各阶特征的 $f_{ij,\mathrm{val}}$ 使用 Gate, 再作一次 DTP 和等变线性变换:

$$
v_{ij}=\operatorname{Linear}\left[
\operatorname{Gate}(f_{ij,\mathrm{val}})
\otimes_{\mathrm{DTP}}Y(\hat r_{ij})\right],
\qquad m_{ij}=\alpha_{ij}v_{ij}.
$$

因此, 第一篇的改进同时发生在两个地方: 注意力权重采用 MLP, 传递的 value 采用非线性消息, 而不是仅仅换掉点积注意力.

{{% thm "标量注意力与等变 value 的组合" %}}

若旋转前后邻居集合不变, $\alpha_{ij}$ 是旋转不变量, $v_{ij}^{(l)}$ 按 $D^{(l)}$ 等变, 则

$$
y_i^{(l)}=\sum_{j\in\mathcal N(i)}\alpha_{ij}v_{ij}^{(l)}
$$

也按 $D^{(l)}$ 等变.

{{% prf %}}

$$
{y_i^{(l)}}'
=\sum_j\alpha_{ij}D^{(l)}(R)v_{ij}^{(l)}
=D^{(l)}(R)\sum_j\alpha_{ij}v_{ij}^{(l)}.
$$

距离定义的邻域在刚体旋转下不变, 因而满足前提. 多头拼接、等变线性层以及相同表示空间内的残差相加, 都保持这一性质.

{{% /thm %}}

### 架构与实验

原论文 Figure 1 可以按以下顺序读:

1. 原子种类生成标量 embedding, 边方向与径向信息生成 edge-degree embedding.
2. 堆叠预归一化的等变注意力和 FFN, 每个子层带残差连接.
3. 输出标量时将节点特征映射到 $l=0$, 再对节点聚合. 在 MD17 的能量与力学习中, 力由能量对坐标的负梯度得到.

QM9 评估小分子量子性质, MD17 评估分子构型的能量和力, OC20 主要评估由初始结构预测弛豫后能量的 IS2RE 任务. 第一篇表明等变 Transformer 能在这些不同规模的任务上取得有竞争力的结果. Table 6、7 的消融进一步区分了 MLP 注意力与非线性消息的贡献; 其中 MLP 注意力在较复杂的 OC20 上更有帮助.

瓶颈也很明确: 增大 $L$ 后, 张量积路径和分量数迅速增长. 要使用更高角向分辨率, 需要改变计算方式.

## EquiformerV2

{{<cite EquiformerV2 full>}} 接入 eSCN 卷积 {{<ref eSCN>}}, 将边上的三维等变卷积化为局部坐标系中的二维旋转等变运算, 再修改激活与归一化来适应更高的表示阶数.

![EquiformerV2 架构, 原论文 Figure 1, 红色为相对第一篇的修改](./equiformer-v2-architecture.png)

### 沿着边旋转坐标系

对每条边选取 $Q_{ij}\in SO(3)$, 使

$$
Q_{ij}\hat r_{ij}=e_z.
$$

这里用传统的 $z$ 轴作为对齐轴; e3nn 的实球谐约定使用相应的 $y$ 轴, 只是基约定不同. 同时旋转输入特征:

$$
\tilde x^{(l)}=D^{(l)}(Q_{ij})x^{(l)}.
$$

在复球谐基下, 北极方向满足

$$
Y_{m_f}^{(l_f)}(e_z)=0\quad(m_f\ne0),\qquad
Y_0^{(l_f)}(e_z)=\sqrt{\frac{2l_f+1}{4\pi}}.
$$

因此, 原来的卷积在局部坐标系中变为

$$
\tilde y_{m_o}^{(l_o)}
=\sum_{l_i,l_f,m_i}w_{l_i,l_f,l_o}(d_{ij})
C_{l_im_i,l_f0}^{l_om_o}
\tilde x_{m_i}^{(l_i)}Y_0^{(l_f)}(e_z).
$$

复基中的 CG 选择规则要求 $m_o=m_i+m_f$. 因为 $m_f=0$, 只剩 $m_i=m_o$. 把 $l_f$ 求和吸收到新的权重中:

$$
\begin{aligned}
A_m^{l_o,l_i}(d)
&=\sum_{l_f}w_{l_i,l_f,l_o}(d)
C_{l_im,l_f0}^{l_om}Y_0^{(l_f)}(e_z),\\
\tilde y_m^{(l_o)}&=\sum_{l_i}A_m^{l_o,l_i}(d)\tilde x_m^{(l_i)}.
\end{aligned}
$$

这时不必显式枚举所有滤波阶数 $l_f$ 的张量积路径, 而可以直接学习按 $m$ 分块的线性变换. 最后将结果旋回:

$$
y^{(l_o)}=D^{(l_o)}(Q_{ij})^{-1}\tilde y^{(l_o)}.
$$

在实基中, 正负 $m$ 组成二维旋转块, 对应关系不是简单的“只取 $m_i=m_o$”, 而是允许 $m_i=\pm m_o$. 对固定 $|m|>0$, 合法的通道混合可写成

$$
\begin{pmatrix}\tilde y_{m}\\\tilde y_{-m}\end{pmatrix}
=\begin{pmatrix}A_m&-B_m\\B_m&A_m\end{pmatrix}
\begin{pmatrix}\tilde x_m\\\tilde x_{-m}\end{pmatrix}.
$$

这里 $A_m,B_m$ 可以混合不同 $l\ge|m|$ 的通道. 这样的块矩阵与绕对齐轴的 $SO(2)$ 旋转相容, 正是 $SO(2)$ linear 的结构. 原论文附录 A.3 给出了实基下更完整的系数重排.

### 局部坐标系为什么不会破坏全局等变性

把一条边对齐到 $e_z$ 的旋转并不唯一: 对齐后仍可绕 $e_z$ 任意旋转. 因此, 不能在局部坐标系中直接放一个不受约束的 MLP.

{{% thm "局部对齐与剩余旋转对称性" %}}

记 $\rho$ 为各阶表示的直和. 若局部映射 $\Phi$ 对所有保持 $e_z$ 的旋转 $H\in SO(2)$ 满足

$$
\Phi(\rho(H)x)=\rho(H)\Phi(x),
$$

则

$$
\mathcal F(x,\hat r)=\rho(Q(\hat r))^{-1}
\Phi\bigl(\rho(Q(\hat r))x\bigr)
$$

与对齐旋转的任意绕轴选择无关, 并且对全局 $SO(3)$ 旋转等变. 这里允许 $\Phi$ 依赖旋转不变的距离参数.

{{% prf %}}

对全局旋转 $R$, 记 $Q=Q(\hat r)$、$Q'=Q(R\hat r)$. 因为 $Q\hat r=e_z$ 且 $Q'R\hat r=e_z$, 矩阵

$$
H=Q'RQ^{-1}
$$

保持 $e_z$, 因而属于剩余的 $SO(2)$ 对称群. 由 $Q'R=HQ$ 得

$$
\begin{aligned}
\mathcal F(\rho(R)x,R\hat r)
&=\rho(Q')^{-1}\Phi\bigl(\rho(Q'R)x\bigr)\\
&=\rho(Q')^{-1}\Phi\bigl(\rho(H)\rho(Q)x\bigr)\\
&=\rho(Q')^{-1}\rho(H)\Phi\bigl(\rho(Q)x\bigr)\\
&=\rho(R)\rho(Q)^{-1}\Phi\bigl(\rho(Q)x\bigr).
\end{aligned}
$$

若只是更换同一条边的对齐旋转, 令 $R=I$ 即得到坐标选择无关性.

{{% /thm %}}

这也是为什么 eSCN 用 $SO(2)$ linear, 而不是任意线性层. 局部坐标变换减少了需要显式处理的自由度, 但没有取消对称性约束.

### 复杂度与两个截断参数

原文将一般张量积的直接稠密计算量记为 $O(L^6)$: 输入输出各有 $O(L^2)$ 个分量, 朴素三指标收缩给出这一上界. CG 稀疏性、路径限制和具体实现会改变实际成本, 所以它不是所有张量积实现的必然下界.

局部坐标方法可以直接按块计数. 忽略通道数, 固定 $|m|$ 后, 包含该 order 的阶数有 $L-|m|+1$ 个, 因而

$$
\sum_{m=-L}^{L}(L-|m|+1)^2=O(L^3).
$$

旋转矩阵分块相乘同样满足

$$
\sum_{l=0}^{L}(2l+1)^2=O(L^3).
$$

这解释了论文中从 $O(L^6)$ 到 $O(L^3)$ 的复杂度比较. 通道混合、边数以及计算旋转矩阵本身的实现开销仍需单独考虑.

V2 中两个参数分别是:

- $L_{\max}$: 全局特征的最大表示阶数.
- $M_{\max}$: 在边对齐的局部坐标系中保留的最大 $|m|$.

因此可以保留 $l=6$ 的表示, 但局部只计算 $|m|\le2$ 的块. 保留或删除完整的实数 $\pm m$ 对, 与剩余的 $SO(2)$ 作用相容, 再旋回后仍可维持卷积的等变性; 代价是限制局部运算的表达能力. $M_{\max}$ 截断不是把全局的高阶表示直接删掉.

### Attention re-normalization

当 $L$ 增大时, 汇入注意力标量分支的几何特征变多, 其数值尺度也会变化. V2 在生成注意力 logits 前加入 LN:

$$
z_{ij}=a^\top\operatorname{LeakyReLU}
\left(\operatorname{LN}(f_{ij,\mathrm{att}}^{(0)})\right),
\qquad \alpha_{ij}=\operatorname{softmax}_j(z_{ij}).
$$

这里 LN 作用于旋转不变的标量, 不会引入新的等变性问题. 作用是控制进入非线性和 softmax 的尺度, 而不是直接对最后的注意力概率再归一化一次.

### 从门控激活到球面激活

为了说明 $S^2$ activation, 先暂时忽略通道下标. 用实正交球谐基将特征 $x$ 对应到一个球面函数:

$$
p_x(\omega)=\sum_{l=0}^{L}\sum_{m=-l}^{l}
x_m^{(l)}Y_m^{(l)}(\omega),\qquad \omega\in S^2.
$$

逆变换通过投影恢复系数:

$$
x_m^{(l)}=\int_{S^2}p_x(\omega)Y_m^{(l)}(\omega)\,d\omega.
$$

因此, 可以先映射到球面, 逐点施加同一个非线性函数 $\varphi$, 再投影回各阶表示:

$$
\mathcal A(x)=\mathcal P_{\le L}\bigl[\varphi(p_x)\bigr],
$$

其中 $\mathcal P_{\le L}$ 表示取回 $0\le l\le L$ 的球谐系数. 非线性发生在各阶叠加后的球面函数上, 因而比单纯用标量缩放各阶特征提供了更直接的跨阶交互.

{{% thm "连续球面激活的等变性" %}}

若球面积分精确计算, 且每个方向使用相同的逐点函数 $\varphi$, 则 $\mathcal A$ 对旋转等变.

{{% prf %}}

由实正交表示可得

$$
p_{\rho(R)x}(\omega)=p_x(R^{-1}\omega).
$$

记球面函数的旋转作用为 $(T_Rp)(\omega)=p(R^{-1}\omega)$, 则逐点激活满足

$$
\varphi(T_Rp)=T_R\varphi(p).
$$

而 $\bigoplus_{l=0}^{L}V_l$ 是旋转下的不变子空间, 球面测度也旋转不变, 因而正交投影与旋转可交换. 合起来得到

$$
\mathcal A(\rho(R)x)=\rho(R)\mathcal A(x).
$$

{{% /thm %}}

重要的是: **截断到有限阶本身不破坏这一等变性, 有限网格近似积分才可能引入误差.** 网格上的非线性生成了超出可解析范围的角向频率后, 数值投影不再等于精确的球面积分. V3 将专门处理这个问题.

V2 发现直接把 Gate 换成 $S^2$ activation 会产生大梯度、导致训练不稳定, 因而提出 **separable $S^2$ activation**. 将输入记为 $(s_a,s_b,x^{(>0)})$, 其中 $s_a,s_b$ 都是额外分出的标量通道:

$$
y^{(0)}=\operatorname{SiLU}(s_a),\qquad
y^{(>0)}=\left[\mathcal A(s_b\oplus x^{(>0)})\right]_{l>0}.
$$

也就是标量主输出走独立 SiLU 分支, 另一组标量参与球面激活, 但球面分支产生的 $l=0$ 输出被丢弃. 不应把它简化成“标量完全不参与高阶非线性”.

### Separable layer normalization

V1 将每个阶数分别归一化, 会抹去不同阶数在归一化前的相对尺度. V2 改为标量与非标量分开, 所有 $l>0$ 共享一个分母. 当各阶通道数均为 $C$ 时, 定义

$$
q_l^2=\frac1{C(2l+1)}\sum_{c=1}^{C}\sum_{m=-l}^{l}
\left(x_{c,m}^{(l)}\right)^2,\qquad l>0,
$$

$$
q_{>0}^2=\frac1L\sum_{l=1}^{L}q_l^2,\qquad
y_{c,m}^{(l)}=\gamma_c^{(l)}
\frac{x_{c,m}^{(l)}}{\sqrt{q_{>0}^2+\epsilon}}.
$$

标量仍使用普通 LN. 共同缩放不会像逐阶归一化那样, 强制不同 $l>0$ 的 RMS 都变成相同值. 这里保留相对尺度指的是除以公共分母这一步; 后续可学习的 $\gamma_c^{(l)}$ 仍然可以重标定各通道.

### 实验如何支持这些改动

V2 Table 1(a) 在 OC20 S2EF-2M、12 个 epoch 的消融中给出:

| 设置 | 能量 MAE (meV) | 力 MAE (meV/Å) |
| --- | ---: | ---: |
| 接入 eSCN 卷积, Gate + 原 LN | 286 | 21.85 |
| 加 attention re-normalization | 279 | 21.86 |
| 直接换为普通 $S^2$ 激活 | 未收敛 | 未收敛 |
| 使用 separable $S^2$, 保留原 LN | 285 | 20.77 |
| 再换为 separable LN | 285 | 20.46 |

这说明高阶卷积本身不是全部贡献: 注意力归一化主要帮助能量, 配套激活与 LN 则改善力预测. 在 Table 2 的 All+MD 设置中, 153M 参数、$\lambda_E=4$ 的模型达到 219 meV 能量 MAE 和 14.2 meV/Å 力 MAE, 对照 eSCN 分别为 228 和 15.6. 两者训练成本并不相同, 因而主表不能代替架构消融.

## EquiformerV3

{{<cite EquiformerV3 full>}} 不再只是扩大角向阶数. 它将问题推进到: **怎样让高表达能力的等变 Transformer 学到足够平滑的势能面, 同时保持高效?**

![EquiformerV3 架构, 原论文 Figure 1](./equiformer-v3-architecture.png)

### 软件实现与合并归一化

V2 的局部卷积需要在按 $l$ 和按 $m$ 排列的特征布局之间切换. 若 $S$ 是这种固定置换, 原计算包含 $S(Dx)$. V3 把它融合到旋转矩阵中:

$$
\widetilde D=SD,\qquad S(Dx)=\widetilde D x.
$$

这只是矩阵乘法的结合律, 不改变模型函数. 配合动态形状编译等实现改进, 论文在 OC20 设置中把训练时间由 270 降至 154 GPU-hours, 约为 $1.75\times$ 加速.

归一化则从“非标量共享分母”进一步发展为“全部阶数共享分母”. 定义

$$
\mu_0=\frac1C\sum_c x_c^{(0)},\qquad
q_0^2=\frac1C\sum_c(x_c^{(0)}-\mu_0)^2,
$$

$$
q_{\mathrm{all}}^2=\frac1{L+1}\sum_{l=0}^{L}q_l^2.
$$

标量先减均值, 非标量不减均值, 然后二者都除以 $\sqrt{q_{\mathrm{all}}^2+\epsilon}$. 这称为 **equivariant merged layer normalization**. 注意它先计算每阶平均再对阶数平均, 并非把全部 $(L+1)^2C$ 个分量直接混在一起计算普通 LN.

| 版本 | 标量分母 | 非标量分母 | 被保留的相对尺度 |
| --- | --- | --- | --- |
| V1 | 标量标准差 | 各阶各自的 RMS | 不主动保留跨阶相对尺度 |
| V2 | 标量标准差 | 所有 $l>0$ 的公共 RMS | 非标量各阶之间 |
| V3 | 全部阶数合并的 RMS | 同一个合并 RMS | 中心化标量与非标量各阶之间 |

V3 还扩大节点 FFN 的隐藏维度. 相比每条边都要执行的消息运算, 每个节点执行一次的 FFN 通常更便宜, 因而是增加容量的相对低成本位置.

### 势能、力与能量守恒

将能量视为坐标的标量函数 $E(X)$, 力通常有两种输出方式:

$$
\text{Direct:}\quad F=F_\theta(X),\qquad
\text{Gradient:}\quad F=-\nabla_X E_\theta(X).
$$

Direct 可以直接输出 $l=1$ 特征, 计算方便, 但旋转等变不等于保守. Gradient 则从一个共同的势能函数求导.

{{% thm "不变势能的梯度是等变力" %}}

若 $E$ 可微且 $E(RX)=E(X)$, 则 $F=-\nabla_X E$ 满足 $F(RX)=RF(X)$. 此处 $R$ 对所有原子坐标块同时作用.

{{% prf %}}

对等式两边关于 $X$ 求导, 链式法则给出

$$
R^\top\nabla E(RX)=\nabla E(X).
$$

左乘 $R$, 再取负号即可. 此外, 对任意闭合路径 $\Gamma$, 若路径上势能可微且单值,

$$
\oint_\Gamma F\cdot dX=-\oint_\Gamma dE=0.
$$

在无外力的连续牛顿动力学 $M\ddot X=-\nabla E$ 中,

$$
\frac{d}{dt}\left(\frac12\dot X^\top M\dot X+E(X)\right)
=\dot X^\top(M\ddot X+\nabla E)=0.
$$

{{% /thm %}}

反过来, 一个等变向量场不一定是某个标量势能的梯度. 即便采用 Gradient, 有限时间步积分的能量漂移也取决于积分器、步长和势能面的导数性质. **旋转等变、保守力、数值模拟中的能量稳定性是相关但不同的要求.** V3 延续 eSEN {{<ref eSEN>}} 对平滑势能面的关注, 同时保留注意力架构.

### 为什么只给消息乘包络还不够

图的邻居集合随原子运动而改变. 某个原子穿过 $r_c$ 时, 若直接删掉一条非零消息, 输出会发生跳变. 常见处理是用截断包络 $c(d)$, 令它在 $d\to r_c^-$ 时趋于 0.

但注意力有额外的问题. 假设节点 $i$ 原本有两个邻居 $j,k$, logits 均为 0, 所以二者权重都是 $1/2$. 当 $j$ 逐渐移出邻域时, 即使 $c(d_{ij})v_{ij}\to0$, 节点 $k$ 的消息系数仍会从 $1/2$ 突然变成 1. 跳变来自 softmax 的分母, 而不只是即将删除的那条边.

V3 因此同时修改权重与 value 分支:

$$
\alpha_{ij}
=\frac{c(d_{ij})e^{z_{ij}}}
{\sum_{k\in\mathcal N(i)}c(d_{ik})e^{z_{ik}}},
\qquad
m_{ij}=\alpha_{ij}\,c(d_{ij})v_{ij}.
$$

在 $c(d_{ij})>0$ 的区域, 前式等价于对 $z_{ij}+\log c(d_{ij})$ 做 softmax; 在边界则使用原来的乘积形式理解其极限. 将两式合起来, 消息为

$$
m_{ij}=\frac{c(d_{ij})^2e^{z_{ij}}v_{ij}}{Z_i},
\qquad
Z_i=\sum_k c(d_{ik})e^{z_{ik}}.
$$

{{% thm "截断处平滑性的一个局部充分条件" %}}

将 $c(d)$ 在 $d\ge r_c$ 时延拓为 0. 若 $c\in C^p$, logits 与 value 在所考察区域中为 $C^p$ 函数, 且 $Z_i$ 在该区域有严格正下界, 则上述注意力消息与聚合输出为 $C^p$ 函数. 一条边跨越截断半径时不会因邻居列表变化产生额外的不连续.

{{% prf %}}

在局部固定的候选原子集合上求和, 用延拓后的 $c$ 将半径外的贡献置零. 分子和分母都是 $C^p$ 函数, 且分母远离 0, 因而商也是 $C^p$ 函数. 对有限个邻居求和仍保持 $C^p$ 性.

{{% /thm %}}

这里的条件不能省略: 若所有邻居同时离开, 需要定义空邻域的处理; 若还按距离硬选 top-$k$ 邻居, 则会出现另外的邻域切换问题. 包络能解决半径边界带来的不平滑, 不代表所有图构造操作自动变得平滑.

例如, 仅用于说明边界条件, 可以取 $u=d/r_c$ 并构造

$$
c(u)=\begin{cases}
1-10u^3+15u^4-6u^5,&0\le u<1,\\
0,&u\ge1.
\end{cases}
$$

它满足 $c(1)=c'(1)=c''(1)=0$, 因而与右侧零函数作 $C^2$ 拼接, 但三阶导数并不连续. 这不是在指定论文实现中的包络, 而是在说明: **需要几阶导数, 就必须检查相应阶数的边界匹配, 不能把“有平滑截断”直接理解成无穷次可微.**

上述命题也不是对整个模型全局光滑性的无条件证明. 例如, 原文注意力 logits 中仍使用 LeakyReLU, 它在零点处不可微; 相应的 $C^p$ 论证只能在避开这些折点、且其余前提成立的局部区域使用. 论文通过截断处理和激活设计改善实际势能面及导数任务表现, 与证明整个网络处处为 $C^\infty$ 函数是两回事.

### 球面网格上的非线性为什么产生等变误差

V2 的连续 $S^2$ 激活在理论上等变, 但实际通过有限网格 $\{\omega_q\}_{q=1}^Q$ 与求积权重 $w_q$ 近似积分:

$$
y_m^{(l)}\approx\sum_{q=1}^{Q}w_q
\varphi(p_x(\omega_q))Y_m^{(l)}(\omega_q).
$$

虽然 $p_x$ 的球谐带宽不超过 $L$, 一般的非多项式 $\varphi$, 如 SiLU, 会产生没有有限带宽上界的输出. 用一维傅里叶级数类比: 对 $\cos\theta$ 施加含高次幂的非线性, 会生成 $\cos 2\theta,\cos 3\theta,\ldots$ 等更高频率.

固定网格不能对所有这些成分精确积分. 旋转输入会改变高频信号相对网格的位置, 数值投影误差随之变化, 因而可能有

$$
\widehat{\mathcal A}(\rho(R)x)
\ne\rho(R)\widehat{\mathcal A}(x).
$$

这并非说非多项式激活在连续球面上不等变, 而是说有限网格下不能一般性地保证精确实现.

### SwiGLU-S2 的构造

V3 借鉴 SwiGLU {{<ref SwiGLU>}} 的乘法门控结构, 但不直接对球面网格值应用 SiLU. 其核心是

$$
p_{\mathrm{out}}(\omega)
=\sigma(s)\,p_1(\omega)p_2(\omega),
$$

其中 $s$ 是旋转不变的标量, $p_1,p_2$ 是由两组等变特征生成的球面函数; 多通道时逐通道相乘. 最后将结果投影回 $l\le L$ 的表示空间.

![Gate、S2 与 SwiGLU-S2 激活的比较, 原论文 Figure 3](./equiformer-v3-activation.png)

与直接在网格上计算 $\operatorname{SiLU}(p_1)p_2=\sigma(p_1)p_1p_2$ 相比, 关键区别是把非线性门控从方向相关的 $p_1(\omega)$ 换成与方向无关的标量 $s$. 网络对输入仍然是非线性的, 但门控不会凭空增加角向频率.

{{% thm "球面乘法的带宽与等变性" %}}

若 $p_1,p_2$ 的球谐带宽均不超过 $L$, 则 $\sigma(s)p_1p_2$ 的带宽不超过 $2L$. 其精确投影到 $l\le L$ 的结果对旋转等变. 若离散求积能精确计算所有参与投影的球谐三重乘积, 则离散实现也保持这一性质, 忽略浮点舍入误差.

{{% prf %}}

任意 $Y^{(l_1)}Y^{(l_2)}$ 的球谐展开只包含 $l\le l_1+l_2$. 因为 $l_1,l_2\le L$, 乘积带宽至多为 $2L$; 标量 $\sigma(s)$ 不改变带宽.

同时,

$$
(T_Rp_1)(\omega)(T_Rp_2)(\omega)
=T_R(p_1p_2)(\omega).
$$

标量门控旋转不变, 精确投影又与旋转可交换, 因而整体等变. 投影到 $l\le L$ 时, 被积函数是两个输入球谐与一个输出球谐的乘积, 总阶数至多 $3L$. 这些函数构成有限维空间, 因而可以选取足够精确的有限球面求积规则. 这与对一般非多项式激活的无限角向频谱积分不同.

{{% /thm %}}

该结论依赖**足够的求积精度**, 不是任意稀疏网格都严格等变. V3 附录 C 也展示了网格不足时的误差. 在 $L_{\max}=6,M_{\max}=2$ 的注意力配置中, 它将球面网格由 $18\times18=324$ 点降为 $8\times20=160$ 点, 数值等变误差仍与严格等变的 Gate 基线处于相近的浮点误差量级. FFN 使用的网格配置不同, 不能把注意力中的 50.6% 减少直接推广为整个网络的网格降幅.

### 球面乘法与张量积是什么关系

展开两个球面函数并投影, 得到

$$
z_m^{(l)}
=\sum_{l_1,m_1,l_2,m_2}
x_{m_1}^{(l_1)}y_{m_2}^{(l_2)}
\underbrace{\int_{S^2}
Y_{m_1}^{(l_1)}Y_{m_2}^{(l_2)}Y_m^{(l)}\,d\omega}
_{\text{Gaunt 系数}}.
$$

Gaunt 系数与 CG 系数存在确定的比例关系, 因而球面乘法实现了一类等变双线性耦合. 但它**不是带任意独立路径权重的完整 CG 张量积**. 由球谐的反演性质

$$
Y_m^{(l)}(-\omega)=(-1)^lY_m^{(l)}(\omega)
$$

可得, 当 $l_1+l_2+l$ 为奇数时, 上面的积分为 0. 例如 $l_1=l_2=1$ 的球面函数相乘可产生 $l=0,2$, 却不包含 $l=1$ 的叉积耦合. 这正体现了球面乘法对耦合路径的限制; 更系统的表达能力与运行时间比较见 {{<ref Price-of-Freedom>}}.

若采用 $Q=O(L^2)$ 个网格点, 每次球谐变换的直接矩阵乘法为

$$
O\bigl(Q(L+1)^2\bigr)=O(L^4),
$$

网格逐点乘法则为 $O(Q)=O(L^2)$. 这解释了 V3 所用球面乘法实现的 $O(L^4)$ 成本. 它与 V2 的 $O(L^3)$ 不矛盾: **V2 简化的是“特征与一条边方向”的卷积, 这里讨论的是“两组一般特征”的双线性交互.**

### 乘法为什么能提高多体表达能力

忽略标量门控和通道混合, 假设中心节点在聚合邻居后得到一个球面函数

$$
p_i(\omega)=\sum_{j\in\mathcal N(i)}\psi_{ij}(\omega).
$$

对两个这样的邻域特征作乘法, 就出现

$$
p_i(\omega)^2
=\sum_j\psi_{ij}(\omega)^2
+\sum_{j\ne k}\psi_{ij}(\omega)\psi_{ik}(\omega).
$$

第二项同时依赖中心 $i$ 与两个邻居 $j,k$, 能建立三体关联. 例如取 $l=1$ 的方向贡献 $\psi_{ij}(\omega)=a(d_{ij})\hat r_{ij}\cdot\omega$, 则

$$
\int_{S^2}\psi_{ij}(\omega)\psi_{ik}(\omega)\,d\omega
=\frac{4\pi}{3}a(d_{ij})a(d_{ik})
\hat r_{ij}\cdot\hat r_{ik}.
$$

右边显式出现夹角余弦, 已不只是两个独立的中心-邻居距离项. 继续堆叠乘法可以生成更高次的邻居联合项. 这是理解 V3 多体表达能力的一条直观推导, 并不意味着所有高体阶函数都能在有限宽度与有限 $L$ 下被完整表示.

V3 按几何 GNN 表达能力研究 {{<ref Geometric-Expressivity>}} 的局部反例进行测试: 在一次消息传递后堆叠 FFN, 两个带 SwiGLU-$S^2$ 的 FFN 已能区分测试中的 2、3、4-body 反例. 这里的结论限定于该反例与网络配置, 不能扩展成“所有使用 Gate 或普通 $S^2$ 的深层网络永远只能表达二体关系”.

因此, $L_{\max}$ 和 body order 必须分开理解. 增大 $L_{\max}$ 提升角向分辨率; 将不同邻居贡献相乘, 则增加共同参与一个描述子的原子关系.

### 训练与实验

V3 在 OMat24 和 Matbench Discovery 中采用直接预测预训练、梯度预测微调. 预训练还使用 DeNS {{<ref DeNS>}} 非平衡结构去噪辅助任务, 以及 dropout 等正则化; 梯度微调时关闭这些辅助训练机制. 因此, 整体结果同时反映架构与训练方式的变化.

OC20 S2EF-2M 的 Table 1 较适合看架构消融:

| 设置 | 能量 MAE (meV) | 力 MAE (meV/Å) | 训练 GPU-hours |
| --- | ---: | ---: | ---: |
| V2, 改为预测总能量 | 242 | 19.73 | 270 |
| 优化实现 | 242 | 19.73 | 154 |
| 加 merged LN | 236 | 19.28 | 150 |
| 扩大 FFN | 209 | 18.96 | 163 |
| 加平滑截断注意力 | 213 | 18.82 | 163 |
| 加 SwiGLU-$S^2$ | 201 | 18.15 | 171 |

表中均为四个验证子集的平均误差, 训练时间在 H100 上测量. 起点已经把吸附能预测改为总能量预测, 不能将这一目标变化的收益归为架构收益. 此外, 最终参数量由 54M 增至 91M, 消融并非严格等参数比较.

平滑截断没有在单点能量 MAE 上单调改善, 这并不与其目的矛盾: 它约束的是边界附近的函数行为. 在仅使用 MPtrj 的 Matbench Discovery 比较中, V3 的热导率误差 $\kappa_{\mathrm{SRME}}$ 为 0.275, 对照的 V2 直接预测模型为 1.676. 该任务涉及二阶、三阶力常数, 因而比单点能量与力更直接检验势能面的高阶导数. 但这一差异包含 Gradient 与 Direct 的区别, 不能全部归因于 SwiGLU-$S^2$.

## 三篇的数学主线

| 关心的问题 | 对应结构 | 关键数学条件 |
| --- | --- | --- |
| 特征如何随旋转变化? | 不可约表示 $D^{(l)}$ | 不同阶具有确定的变换规律 |
| 不同阶如何交互? | CG 张量积 | 耦合映射满足交织关系 |
| 注意力如何保持等变? | 标量权重乘等变 value | 权重不变, 消息与输出按同一表示变换 |
| 如何降低边卷积成本? | 对齐边方向后作 $SO(2)$ 运算 | 局部映射尊重剩余绕轴对称性 |
| 如何加强非线性? | 球面激活 | 连续操作与旋转交换, 离散求积需足够精确 |
| 如何在有限网格上控制误差? | 标量门控 + 球面双线性乘法 | 有限角向带宽与相应的精确求积 |
| 邻域改变时如何平滑? | 包络同时进入 softmax 与消息 | 包络边界导数匹配, 分母不退化 |
| 如何得到保守力? | $F=-\nabla E$ | 力来自同一个可微、单值的势能函数 |

Equiformer 的发展不是不断把模型“做得更等变”, 而是围绕同一组对称性约束, 逐步解决**如何表达、如何高效计算、如何稳定训练、如何保持物理函数的良好性质**. 第一篇建立基本算子与注意力结构, 第二篇释放高阶表示的计算能力, 第三篇进一步处理多体交互、有限网格误差与势能面的平滑性.
