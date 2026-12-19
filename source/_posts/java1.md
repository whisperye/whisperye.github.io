---
title: Java 入门 02｜类、对象与方法
cover: '/img/A10F89AC975FBBD7CC8036C3F173A870.jpg'
cover_view: { fit: cover, x: 50, y: 21, zoom: 100 }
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

 

<iframe src="/demos/java-method-card.html" title="Java 方法演示" width="100%" height="697" style="border: 0;"></iframe>

