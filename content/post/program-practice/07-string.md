---
title: 程序设计实习(7) —— string 类
date: 2025-04-15
slug: program-practice/string
categories:
    - 课程
    - 计算机
    - 程序设计实习
materials:
    - text: 本节课件
      url: /materials/program-practice/09-string类.pdf
---

string 类是模板类:

```cpp
typedef basic_string<char> string
```

## 成员函数

- 构造函数:

    ```cpp
    string s1("Hello");
    string month = "March";
    string s2(8,'x')
    string error1 = 'c'; // 错
    string error2('u'); // 错
    string error4(8); // 错
    ```

    支持流插入/提取运算符, 支持 `getline` 函数.
- 访问字符:

    ```cpp
    s1[0] = 'h';
    s1.at(0) = 'h';
    ```

    `at` 函数会检查下标是否越界, 如果越界会抛出异常.
- 复制:

    ```cpp
    string s3 = s1; // 复制
    s3.assign(s1); // 复制
    ```

- 比较: 用 `==`, `!=`, `<`, `<=`, `>`, `>=` 运算符.
- 查找:

    ```cpp
    s1.find('l'); // 返回第一个 'l' 的下标
    s1.find('l', 3); // 从下标 3 开始查找
    s1.rfind('l'); // 返回最后一个 'l' 的下标
    ```

    如果没有找到, 返回 `string::npos` (即 `-1`).
- 拼接:

    ```cpp
    s1 += " world"; // 拼接
    s1.append(" world"); // 拼接
    ```

- 删除:

    ```cpp
    s1.erase(0, 2); // 删除下标 0 到 2 的字符
    ```

- 替换:

    ```cpp
    s1.replace(2, 3, "haha") // 从下标 2 开始的 3 个字符替换为 "haha"
    ```

- 插入:

    ```cpp
    s1.inqsert(2, "abc"); // 在下标 2 处插入 "abc"
    ```

- 子串:

    ```cpp
    s1.substr(2, 3); // 从下标 2 开始的 3 个字符
    ```

- 流处理: 类似 `istream` 和 `osteram` 进行标准流输入输出, 我们用 `istringstream` 和 `ostringstream` 进行字符串上的输入输出, 也称为内存输入输出.

    ```cpp
    string input = "12 Hello";
    istringstream iss(input);
    int a;
    string s;
    iss >> a >> s; // 读取整数和字符串
    ```
