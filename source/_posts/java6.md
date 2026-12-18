---
title: Java 入门 07｜抽象类，接口和其他常用类型
cover: '/img/11B72C94505A7E60135CC8F9FD645CF3.jpg'
cover_view: { fit: cover, x: 50, y: 72, zoom: 100 }
date: 2026-12-18 18:37:06
tags:
  - 学习
  - Java
---

# 抽象类

在类的声明前加上`abstract`时， 这个类就变成了一个抽象类， 里面要放抽象方法， 也可以放正常方法

## 抽象方法

抽象方法不仅仅是在方法前加`abstract`， 抽象方法只能是一个定义， 没有方法体。而具体的实现就要交给子类， 并且子类要实现这个抽象类里面的所有抽象方法， 如果不实现的话就得把自己定义成一个抽象类，再交给它的子类进行实现， 否则就会报错



<iframe src="/demos/java-abstract-class-card.html" title="Java 抽象类演示" width="100%" height="900" style="border: 0;"></iframe>



## 抽象类不能用`new`来创造示例

抽象类不是具体的类的定义， 是类的抽象， 不能具体化， 一般只能用来被继承

## 抽象方法的访问权限不能是`private`

因为抽象方法必须要子类来实现， 而private是连子类都访问不了的关键字

# 接口(interface)

## 接口是什么

接口只能表示某个确切的功能， 也就是只包含方法的定义， 它的内容只能通过类来实现(但是话又说回来， Java8过后限制放宽了)



<iframe src="/demos/java-interface-card.html" title="Java 抽象类演示" width="100%" height="900" style="border: 0;"></iframe>



### 接口的默认实现(Java 8过后)

Java8过后， 可以在接口里面用`default`直接进行方法的默认实现

```java
public interface Study
{
	void study();
	
	default void study()
	{
		System.out.println("我是默认实现");
	}
}
```

当然在类里定义也是可以的， 如果两个都定义了， 优先使用在类中定义的方法

### 接口中的变量和方法(Java 8过后)

不允许成员变量， 但是可以写静态变量和静态方法

```java
public interface Study
{
	public static final int a = 10;//接口中的变量后续都不能修改
	
	public static void test()//接口中的静态方法只能是public的
	{
		System.out.println("我是静态方法");
	}
}
```

### 接口中的private方法(Java 9过后)

这种方法是用来允许接口内部的默认方法进行使用的，外部无法使用

```java
public interface Study
{
	default void study()
	{
		System.out.println("我是默认实现");
		inner();
	}
	
	private void inner()//内部方法， 外部无法使用
	{
		System.out.println("我是一系列内部操作");
	}
}
```

## 接口多态

在Main里，用接口类型去接收实现类对象， 然后就可以实现对应接口的功能， 当然Object类里面的内容也可以用

```java
public class Main
{
    public static void main(String[] args)
    {
        Study s = new Student("小明", 20, "男");
        s.study();
    }
}

//输出我要学习
```

### 向下转型

接口同样支持向下转型

```java
public class Main
{
    public static void main(String[] args)
    {
        Study s = new Student("小红", 20, "m");
        if(p instanceof Student student)
        {
            student.study();
        }
    }
}
```

## 多实现

接口不同于继承， 接口可以同时实现多个， 多个接口的实现用逗号隔开

```java
public class Student extends Person implements Study, A, B, C
{
    //在类里进行使用的时候就必须实现所继承的所有抽象方法
}
```

## 接口继承

接口是可以继承其他接口的, 并且没有数量限制， 是可以多继承的

```java
public interface A extends B, C, D
{
	//写A自己的功能， 也可以不写（同时在调用接口A的时候就自动拥有了BCD的功能）
}
```

# 其他类型

在创建新的类时我们可以发现除了普通类和接口还有其他类型，接下来就介绍几个比较常用的。

![image-20261218145539510](image-20261218145539510.png)

## 枚举类`enum`

当我们要限制获得状态内容的时候就会用到枚举类， 枚举类的语法稍微有点不一样



<iframe src="/demos/java-enum-card.html" title="Java 抽象类演示" width="100%" height="900" style="border: 0;"></iframe>



### 添加成员方法

其实枚举类本质上时一个普通的类， 他继承自Enum类， 我们每定义一个状态其实就是一个Status类型的成员变量(这里了解一下大概原理即可， 感兴趣的可以对class文件进行反编译去查看)

因此， 我们就可以给枚举类型添加独有的成员方法



<iframe src="/demos/java-enum-constructor-card.html" title="Java 抽象类演示" width="100%" height="900" style="border: 0;"></iframe>



## 记录类(Java 16过后)`record`

专用于一些保存不可变的数据的类型， 也就是说数据存储进去后默认是`final`变量， 与枚举类类似， 但他继承的是`java.lang.Record`抽象类， 所以他内置了一些方法， 比如`toString`, `equals`, `hashcode`, `get`

需要注意的是， 这个类可以实现接口但是不能继承



<iframe src="/demos/java-record-card.html" title="Java 抽象类演示" width="100%" height="900" style="border: 0;"></iframe>



在记录类内部也是可以写方法的， 甚至可以对自带的方法进行再次重写， 比如

```java
//在Order里对equals进行重写， Main的内容还是上面的
public record Order(int id, String product, String address) {
    @Override
    public boolean equals(Object obj)
    {
        return false;
    }
}

//控制台输出
false
```

## 密封类（Java 17过后）`sealed，permits`

这一类主要是解决继承的问题， 前面讲过如果不能被继承就加`final`， 但这样的就太绝对了， 为了放宽要求， 就引入了密封类

`non-sealed`意思就是重新开放为普通类， 可以任意继承

### 要求

-   可以基于普通类， 抽象类， 接口， 也可以是继承自其他接了抽象类的子类或是实现了其他接口的类
-   必须有子类继承， 并且不能是匿名内部类或者是lambda的形式（后面会介绍）
-   sealed写在原来final的位置， 但是不能和final， non-sealed同时出现
-   继承的子类必须明确标记final， sealed或者non-sealed(也就是子类不能再被继承或者是有条件的继承)

```java
//此时就是密封类， 只允许Student和Teacher类继承
public sealed class Person permits Student, Teacher
{}

//子类格式, non-sealed处还可以是final或者sealed， 但必须三选一
public non-sealed class Student permits Person
{}
```

