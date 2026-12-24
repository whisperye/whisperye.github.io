---
title: Java 中级 04｜异常机制
cover: '/img/D9F94E1C20F9D2C85C46A0C856A8289C.jpg'
cover_view: { fit: cover, x: 50, y: 38, zoom: 100 }
date: 2026-12-24 20:52:26
tags:
  - 学习
  - Java
---

# 异常机制

异常类似于报错， 在程序运行时出现某些情况的时候就会出现在控制台

而他的本质就是某些类的具体对象， 至于是哪些类呢后面会介绍， 但这些类都继承自`Exception`

看懂这些异常有什么好处呢， 你的程序会越写越大， 人可能会越写越晕， 难免会出现一些傻瓜错误， 这个时候看懂控制台里的异常就能帮你更好的改代码

## 异常的类型

### 运行时异常

编译时没有察觉出的问题， 只有在运行时才发觉出的错误称为运行时异常， 所有运行时异常都继承自`RuntimeException`

最简单、最经典的一个就是空指针，一行` String s = null; s.length();` 就能触发，你可以直接跑一下试试，控制台会打印出 `Exception in thread "main" java.lang.NullPointerException` 这样一段红色报错。

### 编译时异常

明确指出可能会出现的异常， 在编译阶段就要进行处理（捕获异常）， 如果不进行处理就无法通过编译， 是直接继承自`Exception`的

比如`protected native Object clone() throws CloneNotSupportedException;`

`throws`提前抛出异常进行声明， 删掉的话就过不了编译

## 错误

错误是致命问题， 一旦出现错误JVM可能就无法正常运行了

比如`Object[] obj = new Object[Integer.MAX_VALUE]`申请了一个极大的数组， 但显然我们的电脑内存是不够申请的， 这个时候就会报错`Exception in thread "main" java.lang.OutOfMemoryError: Requested array size exceeds VM limit`

## 自定义异常

在你写自己的项目的时候， 我们对异常的定义可以更新到业务层面， 比如登录时密码错误， 注册时用户名已存在， 而这些仅凭JDK自带的异常是判定不出来的， 因此我们就可以对异常自定义（沃趣原来这也叫异常）

```
Exception
├── RuntimeException                 ← 运行时异常走这条
│        └── NullPointerException、ArithmeticException 等
└── 其它子类（受检异常）             ← 编译时异常走这条
         └── IOException、SQLException 等

```

### 自定义编译时异常

继承到`Exception`就够了

```java
public class TestException extends Exception {
    public TestException(String message) {
        super(message);   // 调用父类带参构造，把 message 当「异常原因」传进去
    }
}
```

### 自定义运行时异常

继承`RuntimeException`

```java
public class TestException extends RuntimeException {
    public TestException(String message) {
        super(message);
    }
}
```

## 抛出异常`throw`

当别人调用我们的方法的时候， 如果传入了错误的参数导致程序无法正常运行， 我们就可以选择主动抛出一个异常来终止程序继续运行下去， 并且告知上一级方法执行出了问题

### 运行时异常

```java
public static int test(int a, int b)
{
	if(b == 0)
	{
		throw new RuntimeException("除数不能为0");
	}
	return a / b;
}

//使用的是RuntimeException的这个构造方法，RuntimeException里的构造方法还是挺多的
public class RuntimeException extends Exception
{
	public RuntimeException(String message)
    {
        super(message);   // 关键：把 message 传给父类 Exception
    }
}
```

当b = 0的时候， 控制台就会输出

```java
Exception in thread "main" java.lang.RuntimeException: 除数不能为0//返回异常对象中的参数
	at com.test.Main.test(Main.java:15)//返回throw的位置
	at com.test.Main.main(Main.java:10)//返回main调用test那一行
```

`new RuntimeException` 表示抛出异常其实就是抛出了一个对象， 并且这个对象携带了一些信息， 他可以告诉我们是什么原因导致异常， 因此在`RuntimeException`的构造方法中我们就可以把原因写进去

### 编译时异常

编译时异常区别就在于抛出异常之前要先用`throws`进行声明， 表示这里可能会出现异常

```java
public class Main
{
	public static void main(String[] args) throws TestException//每一个调用的地方都要处理， 要么写throws， 要么用try-catch
	{
		int a = div(10, 0);
		System.out.println(a);
	}

    private static int div(int a, int b) throws TestException//声明要处理这个异常， 省去就无法过编译
    {
        if(b == 0)
        {
            throw new TestException("0不能做除数");
        }
        return a / b;
    }
}

//新建一个异常类
public class TestException extends Exception
{
	public TestException(String message)
	{
		super(message);
	}
}
```

>   需要注意的是， 在一个方法里可能会出现多个异常， 那么在声明的时候就全都要声明， 多个异常用逗号隔开

```java
public static void test(int a) throws FileNotFoundException, ClassNotFoundException
{
	if(a == 1)
	{
		throw new FileNotFoundException();
	}
	else
	{
		throw new ClassNotFoundException();
	}
}
```

当然， 不是只有编译时异常才需要声明， 运行时也可以声明， 但不强制

## 捕获异常(try-catch）

出现异常的时候， 默认是交给JVM来处理， 也就是终止程序的运行， 并在控制台打印信息， 如果我们想改变这个规则， 自己处理这个问题， 让程序继续运行下去， 就需要对异常进行捕获

我们可以将代码编写到`try`语句块中， 只要是这个范围内发生的异常， 都可以被捕获， 用`catch`就可以对指定的异常进行捕获, 将异常捕获过后程序就可以正常运行了

>catch捕获的类型只能是`Throwable`的子类， 也就是说要么是异常， 要么是错误（很少）， 不能是其他的类型

```java
public class Main
{
	public static void main(String[] args)
	{
		try
		{
			Object obj = null;
			obj.toString();
		}
        //因为异常本身是一个对象， catch实质是用一个局部变量去接收异常， 而且这个变量后续还能操作， 所以要起个变量名
		catch(NullPointerException e)//注意括号里一定要写对异常的类型， 不然无法捕获， 还是会默认给JVM进行处理， 当然如果你分不清或者懒得写的话， 直接写Exception也没有毛病
		{
			System.out.println("try中发生了异常， 被捕获到了， 现在是补救措施");//只有在try语句块里捕获到异常过后才会执行catch里的语句
		}
		
		System.out.println("我是后面的代码块");
	}
}
```

一个try语句后面的catch语句数量是没有限制的， 也就是说对不同的异常捕获可以有不同操作, 但是需要注意顺序

```java
try
{}
catch(RuntimeException e)//父类在前， 会将子类也捕获
{}
catch(NullPointerException e)//永远都不会被捕获
{}
catch(TestException e)//也不会被捕获
{}
```

 如果想多个异常相同操作的话也可以， 用|分开就行

```java
catch(NullPointerException | TestException e)
```

### finally

无论是否发生异常， 都会执行finally里的语句块

```java
try
{}
catch(Exception e)
{}
finally
{
	System.out.println("我是最终操作");
}
```

`try`语句块至少要配合`catch`或`finally`中的一个

如果只有`finally`的话， 异常不会被捕获， 编译时异常就必须写`throws`来交给上一级处理

并且如果最终是交给JVM进行处理的话， 程序就会运行完`finally`里的语句后终止整个程序

```java
try
{}
finally
{
	System.out.println("我是最终操作");
}
```

感觉整个逻辑有点像if-else， 理解不明白可以试着按这个思路再想想
