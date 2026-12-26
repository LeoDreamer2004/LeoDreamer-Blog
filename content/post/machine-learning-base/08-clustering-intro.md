---
title: 机器学习基础(8) —— 聚类简介
date: 2025-04-08
slug: machine-learning-base/clustering-intro
categories:
    - 课程
    - 数学
    - 机器学习基础
materials:
    - text: 本节课件
      url: /materials/machine-learning-base/MachineLearning-8.pdf
    - text: 作业 5
      url: /materials/machine-learning-base/homework-5.pdf
---

## 基于原型的聚类方法

与监督学习不同, 无监督学习基于数据集 $\mathcal{D}=\{x_i\}_{i=1}^N$, 没有标签 $y_i$. 基于原型的方法通常假设数据内在的分布结构可以通过一组原型刻画, 先对原型初始化, 然后按照相应策略和准则进行迭代更新.

### K-means 聚类

{{% algo "K-means 聚类" %}}

{{% algo/input %}} 数据集 $\mathcal{D}=\{x_i\}_{i=1}^N$, 聚类簇个数 $K$.

{{% algo/output %}} 簇划分 $\mathcal{C}=\{C_l\}_{l=1}^K$.

1. 选择 $K$ 个样本点作为初始簇心 $\mu_l$. 初始化 $C_l = \emptyset$.
2. 对每个 $x_i$, 求 $x_i$ 的簇标记 $\lambda_i = \argmin_j \|x_i - \mu_j\|^2$, 即找到距离最近的簇心, 并将 $x_i$ 加入到 $C_{\lambda_i}$.
3. 对每个簇 $C_l$, 更新簇心 $\mu_l = \frac{1}{|C_l|} \sum_{x_i \in C_l} x_i$.
4. 如果簇心不再变化, 则停止迭代, 否则返回第 2 步.
5. 返回 $\mathcal{C} = \{C_l\}_{l=1}^K$.

{{% /algo %}}

一般会基于不同的核心多次运行 K-means. 均值运算对于噪声和离群点非常敏感.

还有一些变体, K-中心点方法通过挑选簇内相对处于最中心位置的一个实际样本点而非样本均值向量来作为簇心.

用 $O_l$ 表示簇 $C_l$ 的簇心样本点, 用 $\mathrm{dist}(x_i, O_l)$ 表示样本点 $x_i$ 和 $O_l$ 的相异程度度量, 则 K-中心点方法相当于通过最小化绝对误差

$$E = \sum_{l=1}^{K} \sum_{x \in C_l} \mathrm{dist}(x, O_l)$$

围绕中心点的划分算法 (PAM) 是一种典型的 K-中心点方法.

{{% algo PAM %}}

{{% algo/input %}} 数据集 $\mathcal{D}=\{x_i\}_{i=1}^N$, 聚类簇个数 $K$.

{{% algo/output %}} 簇划分 $\mathcal{C}=\{C_l\}_{l=1}^K$.

1. 首先对每个簇的中心点进行随机初始化，并将非中心点的样本划分到簇心与其最相似的簇中，形成样本集的初始划分.
2. 然后采用贪心策略，迭代更新划分，直到没有变化为止.
3. 对当前的一个中心点 $o_l$, 随机选择一个非中心点样本 $x_i$, 评估以 $x_i$ 替代 $o_l$ 作为簇心能否得到更好的划分.
4. 如果这种替代能得到更好的划分，则以 $x_i$ 作为簇 $C_l$ 的新中心点, 然后对当前的非中心点样本进行重新划分;
5. 尝试这样所有可能的替换, 直到簇划分不再发生变化为止.

{{% /algo %}}

PAM 算法使用中心点作为簇的原型表示，可以避免均值向量作为原型时易受离群点影响的问题.

### Gauss 混合模型

{{% def %}}

**Gauss 混合模型** 是指具有如下概率分布密度函数的模型:

$$p(x|\theta) = \sum_{k=1}^K \alpha_i p(x | \mu_i, \Sigma_i)$$

其中:

1. $\alpha_i$ 是混合系数, 满足 $\sum_{i=1}^K \alpha_i = 1$;
2. $p(x | \mu_i, \Sigma_i)$ 是 Gauss 分布, 其均值为 $\mu_i$, 协方差矩阵为 $\Sigma_i$, 即
    $$p(x|\mu_i, \Sigma_i) = \frac{1}{\sqrt{(2\pi)^n |\Sigma_i|}} \exp\left(-\frac{1}{2}(x - \mu_i)^\top  \Sigma_i^{-1} (x - \mu_i)\right)$$

{{% /def %}}

给定样本集 $\mathcal{D}=\{x_i\}_{i=1}^N$, 基于 Gauss 混合模型的聚类算法假定样本 $x_j$ 依据 Gauss 混合分布生成, 即先以概率 $\alpha_i$ 选择一个高斯分布 $p(x | \mu_i, \Sigma_i)$, 然后从该高斯分布中生成样本 $x_j$.

对 $x_j$, 设 $z_j$ 表示生成 $x_j$ 的分模型, 即 $p(z_j = i) = \alpha_i$. 后验概率最大化

$$
\lambda_j = \argmax_i p(z_j = i | x_j)
$$

由 Bayes 公式, 忽略相同的分母, 则

$$
\begin{aligned}
\lambda_j &= \argmax_i p(x_j | z_j = i) p(z_j = i) \\
&= \argmax_i p(x_j | \mu_i, \Sigma_i) \alpha_i
\end{aligned}
$$

考虑对数似然函数

$$
LL(\theta | \mathcal{D}) = \sum_{j=1}^N \log p(x_j | \theta) = \sum_{j=1}^N \log \left( \sum_{i=1}^K \alpha_i p(x_j | \mu_i, \Sigma_i) \right)
$$

并不是很好求解. 我们引入隐变量 $z_{ji}$ 表示 $x_j$ 由第 $i$ 个高斯分布生成, 即

$$
z_{ji} = \begin{cases}
1, & \text{if } z_j = i \\
0, & \text{otherwise}
\end{cases}
$$

则这样的对数似然函数可以写成

$$
\begin{aligned}
LL(\theta \mathcal{D}|Z)&=\sum_{j=1}^N \sum_{i=1}^K z_{ji} \log \left( \alpha_i p(x_j | \mu_i, \Sigma_i) \right) \\
&=\sum_{i=1}^K \left( \sum_{j=1}^N z_{ji} \right) \log \alpha_i + \sum_{i=1}^K \sum_{j=1}^N z_{ji} \log p(x_j | \mu_i, \Sigma_i)
\end{aligned}
$$

常采用 EM 算法迭代求解.

{{% algo EM %}}

1. **E步**, 求期望: 基于当前参数 $\theta^{(t)}$, 计算对数似然函数关于 $Z$ 的期望:
    $$
    Q \left(\theta | \theta^{(t)}\right) = \mathbb{E}_{Z} \left[ LL(\theta | \mathcal{D}, Z) | \mathcal{D}, \theta^{(t)} \right] = \sum_Z LL(\theta | \mathcal{D}, Z) p(Z | \mathcal{D}, \theta^{(t)})
    $$
2. **M步**, 最大化: 通过最大化 $Q\left(\theta | \theta^{(t)}\right)$ 来更新参数 $\theta$:
    $$
    \theta^{(t+1)} = \argmax_{\theta} Q\left(\theta | \theta^{(t)}\right)
    $$
3. 迭代直到收敛.

{{% /algo %}}

用 EM 算法估计参数:

$$
LL(\theta|\mathcal{D},Z)=\sum_{i=1}^k\left\{\left(\sum_{j=1}^Nz_{ji}\right)\log\alpha_i+\sum_{j=1}^Nz_{ji}\log p(x_j|\mu_i,\sigma_i^2)\right\}
$$

令 $n_i=\sum_{j=1}^Nz_{ji}$, 则

$$
\begin{aligned}
& LL(\theta|\mathcal{D},Z)=\sum_{i=1}^k\left\{n_i\log\alpha_i+\sum_{j=1}^Nz_{ji}\log p(x_j|\mu_i,\sigma_i^2)\right\} \\
& =\sum_{i=1}^{k}\left\{n_{i}\log\alpha_{i}+\sum_{j=1}^{N}z_{ji}\left[\log\left(\frac{1}{\sqrt{2\pi}}\right)-\log\sigma_{i}-\frac{1}{2\sigma_{i}^{2}}(x_{j}-\mu_{i})^{2}\right]\right\}
\end{aligned}
$$

我们考虑 $z_{ji}$ 期望:

$$
\begin{aligned}
\gamma_{ji}^{(t)} &= E_{Z} \left[ z_{ji} | \mathcal{D}, \theta^{(t)} \right] = p\left(z_{ji} = 1 | \mathcal{D}, \theta^{(t)}\right) \\
&= p\left(z_j = i | \mathcal{D}, \theta^{(t)}\right) = \frac{\alpha_i^{(t)} p\left(x_j | \mu_i^{(t)}, {\sigma_i^2}^{(t)}\right)}{\sum_{l=1}^k \alpha_i^{(t)} p\left(x_j | \mu_l^{(t)}, {\sigma_l^2}^{(t)}\right)}
\end{aligned}
$$

则对 $E$ 步, 有:

$$
\begin{aligned}
Q\left(\theta |\theta^{(t)}\right) &= E_Z \left[ LL(\theta | \mathcal{D}, Z) | \mathcal{D}, \theta^{(t)} \right] \\
&= \sum_{i=1}^k \left\{ \sum_{j=1}^N \gamma_{ji}^{(t)} \log \alpha_i + \sum_{j=1}^N \gamma_{ji}^{(t)} \left[\log\left(\frac{1}{\sqrt{2\pi}}\right)-\log\sigma_{i}-\frac{1}{2\sigma_{i}^{2}}(x_{j}-\mu_{i})^{2}\right]\right\} \\
\end{aligned}
$$

既然要极大化 $Q\left(\theta |\theta^{(t)}\right)$, 那么我们可以对 $\mu_i$, $\sigma_i^2$ 分别求偏导数, 令其为 $0$. 分别得到:

$$
\begin{aligned}
\mu_i^{(t+1)} &= \frac{\sum_{j=1}^N \gamma_{ji}^{(t)} x_j}{\sum_{j=1}^N \gamma_{ji}^{(t)}} \\
{\sigma_i^2}^{(t+1)} &= \frac{\sum_{j=1}^N \gamma_{ji}^{(t)} \left(x_j - \mu_i^{(t+1)}\right)^2}{\sum_{j=1}^N \gamma_{ji}^{(t)}}
\end{aligned}
$$

注意 $\alpha_i$ 还有约束 $\sum_{i=1}^k \alpha_i = 1$, 为此用 Lagrange 对偶, 令

$$
L(\theta, \beta) = Q\left(\theta |\theta^{(t)}\right) + \beta \left(1 - \sum_{i=1}^k \alpha_i\right)
$$

对 $\alpha_i$ 求偏导数, 令其为 $0$, 可得:

$$
n_i^{(t)} = \beta \alpha_i
$$

两边求和, 随后可以得出 $\alpha$:

$$
N = \sum_{i=1}^k n_i^{(t)} = \beta \sum_{i=1}^k \alpha_i = \beta
$$

$$
\alpha_i^{(t+1)} = \frac{n_i^{(t)}}{\beta} = \frac{\sum_{j=1}^N \gamma_{ji}^{(t)}}{N}
$$

把这些综合起来, 就得到基于 Gauss 混合模型的 EM 算法 (GMM):

{{% algo GMM %}}

{{% algo/input %}} 数据集 $\mathcal{D}=\{x_i\}_{i=1}^N$, 聚类簇个数 $K$.

{{% algo/output %}} 簇划分 $\mathcal{C}=\{C_l\}_{l=1}^K$.

1. 初始化参数 $\theta =\{\alpha_i, \mu_i, \Sigma_i\}_{i=1}^K, C_l = \emptyset$.
2. **E步**: 计算后验概率:
    $$
    \gamma_{ji} = p(z_j = i | x_j, \theta) = \frac{\alpha_i p(x_j | \mu_i, \Sigma_i)}{\sum_{l=1}^K \alpha_l p(x_j | \mu_l, \Sigma_l)}
    $$
3. **M步**: 更新参数:
    $$
    \begin{aligned}
    \mu_i &= \frac{\sum_{j=1}^N \gamma_{ji} x_j}{\sum_{j=1}^N \gamma_{ji}} \\
    \Sigma_i &= \frac{\sum_{j=1}^N \gamma_{ji} (x_j - \mu_i)(x_j - \mu_i)^\top }{\sum_{j=1}^N \gamma_{ji}} \\
    \alpha_i &= \frac{\sum_{j=1}^N \gamma_{ji}}{N}
    \end{aligned}
    $$
4. 重复步骤 2 和 3, 直到收敛.
5. 对于每个 $x_j$, 求 $x_j$ 的簇标记:
    $$
    \lambda_j = \argmax_i \alpha_i p(x_j | \mu_i, \Sigma_i)
    $$
    并将 $x_j$ 加入到 $C_{\lambda_j}$.
6. 返回 $\mathcal{C} = \{C_l\}_{l=1}^K$.

{{% /algo %}}

## 层次聚类算法

允许在聚类过程中对已有的簇进行合并或分裂, 通过对样本集不同层次的划分形成树状结构.

AGNES 算法是自底向上的层次聚类算法, 其基本思想是从每个样本点开始, 逐步合并最相近的簇. 关于衡量簇之间的距离, 可以有很多定义, 例如最小距离, 最大距离, 平均距离, 质心距离, 中心距离等. 如果一个聚类算法分别选用最小距离/最大距离/平均距离作为两个簇的距离, 则相应的算法分别被称为单连接算法/全连接算法/均连接算法.

AGNES 算法采用距离 (相异性) 矩阵来保存当前簇之间的距离:

$$M(i,j)=d(C_i,C_j),\quad i,j=1,2,\cdots,N$$

随着每次距离最近的两个簇的合并, 对距离矩阵也作相应的修正. 不妨设当前距离最近的两个聚类簇为 $C_i^*$ 和 $C_j^*$ 且 $i^*\lt j^*$, 则

1. 将 $C_j^*$ 并入 $C_{i^*}$, 将合并以后的新簇仍然记作 $C_i^*$,并将所有 $j>j^*$ 簇 $C_j$ 的下标减 $1$, 重新标记为 $C_{j-1}$;
2. 删除当前距离矩阵$M$的第 $j^*$ 行与第 $j^*$ 列;
3. 将 $M(i^*,j)$ 和 $M(j,i^*)$ 更新为 $d(C_{i^*},C_j)$.

DIANA 算法恰好与 AGNES 相反, 它是自顶向下的层次聚类算法.

## 基于密度的聚类方法

将簇看作是数据空间中被稀疏区域分开的稠密区域, 聚类就是发现并不断扩展稠密区域的过程. DBSCAN 算法是典型的基于密度的聚类算法.

为了刻画稠密区域, DBSCAN 算法引入了密度可达性和密度相连的概念:

{{% def %}}
对于样本点 $x_i \in \mathcal{D}$, 在其 $\epsilon$ - 邻域

$$
N_\epsilon(x_i) = \{x_j \in \mathcal{D} | \|x_i - x_j\| \leq \epsilon\}
$$

内, 包含至少 $\mathrm{MinPts}$ 个样本点的点称为 **核心点**.

如果 $x_j$ 位于核心点 $x_i$ 的 $\epsilon$ - 邻域内, 则称 $x_j$ 由 $x_i$  **直接密度可达**, 一般地, 如果存在一个序列 $p_1=x_i, p_2, \cdots, p_k=x_j$, 使得 $p_{l+1}$ 由 $p_l$ 直接密度可达, 则称 $x_j$ 由 $x_i$ **密度可达**. 如果存在 $p \in \mathcal{D}$ 使得 $x_i$ 和 $x_j$ 都由 $p$ 密度可达, 则称 $x_i$ 和 $x_j$ **密度相连**.

此时, 我们定义 **簇** 是满足如下条件的样本点集合:

- 如果 $x_i,x_j \in C$, 则 $x_i,x_j$ 是密度相连的;
- 对任一 $x_i \in C$, 如果 $x_j$ 由 $x_i$ 密度可达, 则 $x_j \in C$;

{{% /def %}}

{{% algo DBSCAN %}}

{{% algo/input %}} 数据集 $\mathcal{D}=\{x_i\}_{i=1}^N$, $\epsilon$ - 邻域半径, 最小点数 $\mathrm{MinPts}$.

{{% algo/output %}} 簇划分 $\mathcal{C}=\{C_l\}_{l=1}^K$.

1. 初始化簇划分 $\mathcal{C} = \emptyset$, 并将所有样本点标记为未访问.
2. 随机选择一个未访问的样本点 $x_i$ 访问: 如果 $x_i$ 是核心点, 则找出由该样本点密度可达的所有样本点, 将它们划分到同一个簇 $C_l$ 中, 否则将 $x_i$ 标记为噪声点.
3. 重复步骤 2, 直到所有样本点都被访问.
4. 返回 $\mathcal{C} = \{C_l\}_{l=1}^K$.

{{% /algo %}}
