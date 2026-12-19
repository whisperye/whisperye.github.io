---
title: Java 入门 06｜Object，Objects和多态
cover: '/img/A10F89AC975FBBD7CC8036C3F173A870.jpg'
cover_view: { fit: cover, x: 50, y: 21, zoom: 100 }
date: 2026-12-17 17:54:59
tags:
  - 学习
  - Java
---

先说清楚：Object 和 Objects 是两个东西

名字就差一个 s，但完全是两码事：

-   **`Object`（单数）**：所有类的"老祖宗"，`java.lang.Object`。每个类都**隐式继承**它，不用自己写。
-   **`Objects`（复数）**：一个"工具类"，`java.util.Objects`，里面全是 `static` 静态方法，帮你少写判空之类的模板代码。

**一个单数、一个复数：`Object` 是父类，`Objects` 是工具类。**

# Object 类

严格意义上来说，Java 里所有的类都是 `Object` 的子类，只不过我们不需要在声明的时候把它写出来（就像 C++ 里不用显式继承某个万能基类一样）。

`Object` 里装着几个最经典的方法，都是**实例方法**，等着子类去重写。先看真实结构，再说用法。

## equals

```java
// Object 类里的 equals（实例方法，无 static，单参数）
public boolean equals(Object obj)
{
    return (this == obj);
}
```

默认就是 `==`，比较两个引用**是不是同一个对象**。所以判断字符串内容时不能直接用这个默认版，要等 `String` 重写它。

用法 `a.equals(b)`，相等返回 true，反之返回 false。

>   另外，`Objects`（复数）工具类还提供了一个**带判空的静态版** `Objects.equals(a, b)`，两个都是 null 也不会报错。

## toString

```java
public String toString() {
    return getClass().getName() + "@" + Integer.toHexString(hashCode());
}
```

用来把对象转成字符串，默认返回"类名 + @ + 哈希码的十六进制"，这个返回值没啥用，一般是**重写后**才有意义。

```java
class Student
{
    public String name;
    public int age;

    @Override
    public String toString()
    {
        return "学生：" + name + "，年龄：" + age;
    }
}
```

------

# Objects 类

`Objects` 是带 s 的工具类，**不用于继承**，就是拿来直接调静态方法的。它里面是一堆帮你省事的方法：

```java
Objects.equals(a, b);      // 安全比较，内部先判空
Objects.isNull(x);         // 判断是否为 null
Objects.nonNull(x);        // 判断是否非 null
Objects.requireNonNull(x); // 为 null 就抛异常
Objects.hashCode(x);       // 安全取哈希码
```

和 `Object` 的区别就一条：**`Object` 的方法是实例方法，靠对象调用 `o.equals(...)`；`Objects` 的方法全是静态方法，用类名调用 `Objects.equals(...)`。**

------

# 多态（Polymorphism）

多态是面向对象的第三大特性，字面意思就是"**多种形态**"——同一个变量，在运行时表现出不同子类的行为。

## 核心就是一句话

```java
Person p = new Student();   // 父类引用，指向子类对象
p.hello();                  // 运行时调用的是 Student 重写后的版本
```

变量的声明类型是 `Person`，但真正执行哪个方法，**看的是对象的真实类型 `Student`，而不是变量的类型 `Person`**。这就是多态。

## 多态的前提（缺一不可）

1.  **要有继承**（或实现接口）
2.  **要有重写** —— 子类重写了父类的方法，否则多态没意义。
3.  **父类引用指向子类对象** —— 就是 `Person p = new Student()` 这种写法。

三个条件串起来，其实刚好是前面学的那些内容拼在一起：**继承 + 重写 → 多态**。

## 多态有什么用

最典型的场景：**写一份代码，能统一处理一堆不同的子类对象**，不用为每种子类各写一套。

```java
class Animal
{
    public void speak()
    {
        System.out.println("动物叫");
    }
}

class Cat extends Animal
{
    @Override
    public void speak()
    { 
        System.out.println("喵喵");
    }
}

class Dog extends Animal
{
    @Override
    public void speak()
    {
        System.out.println("汪汪"); 
    }
}

public class Main
{
    public static void main(String[] args)
    {
        Animal[] animals = { new Cat(), new Dog(), new Cat() };

        for (Animal a : animals)
        {
            a.speak();   // 循环里不用管具体是猫还是狗，各自输出自己的
        }
        // 输出：喵喵  汪汪  喵喵
    }
}
```

注意那个 `for` 循环：`a` 的类型一直是 `Animal`，但每次调用 `speak()` 都是对应子类的版本。**以后再加一个新的子类（比如 `Bird`），主循环一行都不用改**，这就是多态带来的可扩展性。

## 多态里的两个限制

用父类引用操作子类对象时，**只能访问父类里有的成员**，子类独有的方法访问不到：

```java
Person p = new Student();
p.hello();      // 可以，父类有 hello
p.study();      // 报错！study 是 Student 独有的，父类引用看不到
```

想调用子类独有方法，要么**强转**，要么用 `instanceof` 判断后再转：

```java
if (p instanceof Student s)
{
    s.study();
}
```
