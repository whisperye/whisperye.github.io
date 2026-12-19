---
title: Java 入门 03｜this、构造方法与 static
cover: '/img/A10F89AC975FBBD7CC8036C3F173A870.jpg'
cover_view: { fit: cover, x: 50, y: 21, zoom: 100 }
date: 2026-12-14 21:56:21
tags:
  - 学习
  - Java
---

# `this` 关键字

视频讲解五分钟给我听蒙了，让ai给我讲又发现一堆新知识，可能不重要或者后面会补充吧，我就写点我看懂的

## 访问成员变量（最常用，解决同名遮蔽）

>   我理解的成员变量就是在这个类里面的全局变量（C里面的说法）， 与之对应的就是局部变量（C和Java都是这个名字）

```java
public Person(String name) {
    this.name = name;    // 左边=成员变量，右边=参数
}
```

## 调用本类方法

>   这个还不知道什么时候会用， 大概意思就是调用方法(函数), 目前只会用第一种就可以了

```java
this.eat();    // 等价于直接写 eat()
```

## 调用本类重载构造器

>   这个就是我说的新知识， 构造器是什么后面会学， 现在也不需要纠结

```java
public Person() {
    this("未知", 0);    // 调用两参构造器
}
```

## 什么时候必须写 `this`？

**只有一种情况非写不可**：参数/局部变量和成员变量**同名**时，想访问成员变量，必须加 `this.`。

其余情况（调方法、访问不冲突的成员变量）`this` 都是**可省略**的，加了只是更清晰。

## 什么时候不能用 `this`？

-   **`static` 方法里** —— 编译报错，因为静态方法没有「当前对象」。

    >   静态方法也没有学， 后面学了就看懂了

-   **给 `this` 赋值** —— `this = xxx` 非法，`this` 是只读引用。

# 方法的重载

>这个概念主要是为了解决方法的重名

在同一个类中, 可以包含多个同名的方法, 但前提是方法中的形参必须不一样(名字或参数类型), 方法的返回类型可以一样或不一样

```java
//参考
int sum(int a, int b) {}

int sum(long a, long b) {}//允许同时存在
int sum(int c, int d) {}//允许同时存在
long sum(int a, int b) {}//不允许同时存在
```

**注意: 方法之间也是可以相互调用的, 与函数用法类似 **

# 构造方法

构造方法不需要填写返回值, 并且方法名称和类名相同(简而言之就是用来给类里的对象进行赋值的), 一个类里可以有多个构造方法(规则和方法的重载相同)

构造方法会在new的时候自动执行(创建一个新对象的时候就会进行赋值)

在一个类里面, 也可以放入代码块, 代码块的执行顺序是后于成员变量初始化先于构造方法的, 可以对构造方法中的变量进行赋值

```java
public class Person
{
    String name;
    int age;
    String gender;
    
    Person(String name, int age)//有参构造
    {
        this.name = name;
        this.age = age;
    }
    
    Person()//无参构造
    {
        this.name = name;
        this.age = age;
    }
```

构造方法里也可以调用其他同类的构造方法 

 **this此时就派上用场了!**

>在方法里用this()进行调用, 括号里的参数形式要与被调用的方法一致, 用this调用完了才能执行这个方法自己的操作
>
>(this调用必须是这个构造方法的第一条语句, 但Java25过后就没有这个限制了)

```java
public class Person
{
    String name;
    int age;
    String gender;

	Person()
	{
		this("小明", 18, null);//null代表不给这个参数赋值, 但是仍然可以调用这个方法
		System.out.println(name);
	}
	
	Person(String name, int age, String gender)
	{
		this.name = name;
		this.age = age;
		this.gender = gender;
	}
```

# 静态（static）

当一个变量或者方法被`static`声明的时候, 他就是一个静态变量或者静态方法, 那么此时这个变量或方法会被这一类的所有对象共同使用.

这一类变量或方法通常直接用类名进行赋值使用

由于静态方法是类公用的, 在静态方法中是无法获取成员变量得.(因为成员变量是独属于某个对象的值)

但在静态方法中是可以访问静态变量的.

## 静态变量

```java
//Main
public class Main
{
    public static void main(String[] args)
    {
        Person p1 = new Person();
   		Person p2 = new Person();
        
        p1.info = "静态";
        //或者直接用
        Person.info = "静态";
        
        System.out.println(p2.info);
        //也可以
        System.out.println(Person.info);
    }
}

//Person类
public class Person
{
    String name;
    int age;
    String gender;
	static String info;
}

//控制台输出
静态
```

## 静态方法

```java
//Main
public class Main
{
    public static void main(String[] args)
    {
        Person.info = "test";
        Person.test();
    }
}

//Person类
public class Person
{
    static String info;
    
	static void test()
    {
        System.out.println("静态");
        Syetem.out.println(info);
    }
}

//控制台输出
静态
test
```

## 静态代码块

在一个代码块前加上static也可以让他变成一个静态代码块, 我们通常用他来对静态变量进行赋值

```java
//Main
public class Main
{
    System.out.println(Person.info);
}

// Person类
public class Person
{
    static String info;

    static {
        info = "静态";
    }
}

//控制台输出
静态
