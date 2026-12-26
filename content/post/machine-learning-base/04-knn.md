---
title: 机器学习基础(4) —— 基于近邻的分类方法
date: 2025-03-14
slug: machine-learning-base/knn
categories:
    - 课程
    - 数学
    - 机器学习基础
materials:
    - text: 本节课件
      url: /materials/machine-learning-base/MachineLearning-4.pdf
---

## k-近邻算法

k-近邻算法的主要思想是, 对于一个给定的样本点 $x$, 找到训练集中与 $x$ 最近的 $k$ 个样本点, 然后根据这 $k$ 个样本点的类别进行多数占优的投票方式来预测 $x$ 的类别.

在 $n$ 维实数空间 $\mathbb{R}$ 中, 通常用 Minkowski 距离来度量两个点 $x_i, x_j$ 的相似性:

{{% def %}}

设 $x_i, x_j \in \mathbb{R}^n$, 则 $x_i, x_j$ 之间的 **Minkowski 距离** $\mathrm{dist}_p(x_i,x_j)$ 定义为

$$
\mathrm{dist}_p(x_i,x_j) = \left( \sum_{l=1}^n |x_i^l - x_j^l|^p \right)^{1/p}
$$

{{% /def %}}

$p=1$ 时, 就是 Manhattan 距离; $p=2$ 时, 就是 Euclidean 距离; $p=\infty$ 时, 就是 Chebyshev 距离. 在必要时, 还可以给每个维度的特征值加权.

{{% algo k-近邻 %}}

{{% algo/input %}} 给定训练样本集 $D = \{(x_i, y_i)\}_{i=1}^n$, 其中 $x_i \in \mathbb{R}^n$, $y_i \in \mathcal{Y} = \{c_1, c_2, \cdots, c_k\}$, 以及距离度量 $\mathrm{dist}$.

{{% algo/output %}} 对于每个样本点 $x \in \mathbb{R}^n$, 预测其类别 $y$.

1. 基于度量 $\mathrm{dist}$, 对于给定的样本点 $x$, 找到训练集中与 $x$ 最近的 $k$ 个样本点所构成的邻域 $N_k^{\mathrm{dist}}(x)$;
2. 采用如下的多数投票规则来预测 $x$ 的类别:

    $$
    y = \argmax_{c_i} \sum_{x_j \in N_k^{\mathrm{dist}}(x)} I(y_j = c_i)
    $$

{{% /algo %}}

如果把 0-1 作为损失函数, 那么 k-近邻算法实际上就是让经验风险最小化.

## 最近邻算法

在 k-近邻算法中, 当 $k=1$ 时, 称为最近邻算法. 因此, 特点是偏差小, 方差大. 这其实是特征空间的一个划分 $\mathcal{X}=\bigcup_{i=1}^n \{R_i\}$. 对每个划分单元 $R_i$, 该单元的数据点到其他样本的距离都不会小于到 $x_i$ 的距离.

## 最近邻算法的扩展

给定样本集 $D = \{(x_i,y_i)\}_{i=1}^n$, 以 $D_i$ 表示属于类 $c_i$ 的样本集, 希望找一个方式把每个 $D_i$ 分成 $k$ 个簇 $(D_{i1}, D_{i2}, \cdots, D_{ik})$, 使得数据分布的方差最小, 即

$$
(D^\ast_{i1}, D^\ast_{i2}, \cdots, D^\ast_{il}) = \argmin_{D_{i1}, D_{i2}, \cdots, D_{ik}} \sum_{j=1}^k \sum_{(x_t,y_t) \in D_{ij}} \Vert x_t-c_{ij} \Vert_2^2
$$

然而很难找到最优解, 因此采用迭代的方式来近似求解:

{{% algo K-means %}}

{{% algo/input %}} 给定训练样本集 $D = \{(x_i,y_i)\}_{i=1}^n$, 其中 $x_i \in \mathbb{R}^n$, $y_i \in \mathcal{Y} = \{c_1, c_2, \cdots, c_k\}$, 以及距离度量 $\mathrm{dist}(x,y)=\Vert x-y \Vert_2$.

{{% algo/output %}} 对于每个样本点 $x \in \mathbb{R}^n$, 预测其类别 $y$.

1. 对每个类 $c_i$ 初始化 $k$ 个簇的中心 $c_{ij}$;
2. 对每个 $(x_t, y_t) \in D_i$ (即 $y_t=c_i$), 令
    $$I_{x_t}= \argmin_{j} \Vert x_t-c_{ij} \Vert_2^2$$
    即将 $x_t$ 分配到最近的簇;
3. 对每个 $D_{ij}$, 更新均值
    $$c_{ij} = \frac{1}{|D_{ij}|} \sum_{(x_t,y_t) \in D_{ij}} x_t$$
4. 重复 2, 3 直到收敛.
5. 对于样本点 $x$, 找到最近的簇中心 $c_{ij}$, 即
    $$c_{ij} = \argmin_{m,n} \Vert x - c_{mn} \Vert_2^2$$
6. 返回预测结果 $y = c_i$.

{{% /algo %}}

有可能会使得某些离分类边界很近的点被错误分类. 引入学习向量量化方法 (LVQ 算法). 让同类和异类的点在构建过程中都能起作用.

{{% algo LVQ %}}

{{% algo/input %}} 给定训练样本集 $D = \{(x_i,y_i)\}_{i=1}^n$, 其中 $x_i \in \mathbb{R}^n$, $y_i \in \mathcal{Y} = \{c_1, c_2, \cdots, c_k\}$, 以及距离度量 $\mathrm{dist}(x,y)=\Vert x-y \Vert_2$, 学习率 $\eta \in (0,1)$.

{{% algo/output %}} 对于每个样本点 $x \in \mathbb{R}^n$, 预测其类别 $y$.

1. 对每个类 $c_m$ 随机选择 $k$ 个点 $I_{mi}$ 作为代表;
2. 对每个样本点 $x_t$, 找到最近的代表元 $I_{m^\ast i^\ast}$, 即
    $$I_{m^\ast i^\ast} = \argmin_{m,i} \Vert x_t - I_{mi} \Vert_2^2$$
3. 如果 $y_t=c_{m^\ast}$, 则
    $$I_{m^\ast i^\ast} \gets I_{m^\ast i^\ast} + \eta(x_t - I_{m^\ast i^\ast})$$
    否则
    $$I_{m^\ast i^\ast} \gets I_{m^\ast i^\ast} - \eta(x_t - I_{m^\ast i^\ast})$$
4. 重复 2, 3 直到收敛.
5. 对于样本点 $x$, 找到最近的代表元 $I_{m^\ast i^\ast}$, 即
    $$I_{m^\ast i^\ast} = \argmin_{m,i} \Vert x - I_{mi} \Vert_2^2$$
6. 返回预测结果 $y = c_{m^\ast}$.

{{% /algo %}}

在最近邻算法和其扩展方法中, 每个簇的代表点也称为相应单元的原型. 这种方法也常被称作原型方法或免模型方法.
