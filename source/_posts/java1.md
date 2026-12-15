---
title: Java 入门 02｜类、对象与方法
cover: '/img/7123F21C6D88AFC26A662A63D69FDCF5.jpg'
date: 2026-12-13 14:31:15
tags:
  - 学习
  - Java
---

# 类

>   我觉得类和结构体很相似， 但是不同的是Java要在文件夹里创建一个新类(类的名字必须是英文的， 最好首字母要大写以示区分)，在另一个文件里编写好过后再在Main里使用， 并且在Main里创建新对象时要用到`new`这个新关键词

{% img /img/Java1.png %}

>   比如在Person这个类文件里， 我们写：

```java
public class Person
{
    String name;
    int age;
    String gender;
}
```

>   那么在Main这个主方法里面就可以：

```java
public class Main
{
    public static void main(String[] args)
    {
        new Person();//此时就创建了一个新对象
        
        Person p1 = new Person();//用p1这个变量来引用这个新对象
        Person p2 = new Person();//这个新对象与p1创建的不是同一个对象，所以p1不等于p2
        
        //对象内属性的赋值与结构体是相似的
    }
}
```

# 方法

>   就是函数，一般在类里写后在Main主函数里进行调用

```java
//Main
public class Main
{
    public static void main(String[] args)
    {
        Person p = new Person();
        p.name = "张三";
        p.age = 18;
        p.gender = "F";
        p.hello();//结构体调用， 但是调用的是方法（也就是函数）
        System.out.println(p.sum(5 , 10));
    }
}

//Person类
public class Person
{
    String name;
    int age;
    String gender;

    void hello()
    {
        System.out.println("姓名：" + name + " 年龄：" + age + " 性别："+ gender);
    }
    
    int sum(int a, int b)
    {
        return a + b;
    }
}

//控制台输出
姓名：张三 年龄：18 性别：F
15
```
