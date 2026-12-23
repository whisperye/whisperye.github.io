---
title: Java 中级 03｜内部类
cover: '/img/B9852CB0FEC171023E7D5528FC45DD85.jpg'
cover_view: { fit: cover, x: 50, y: 57, zoom: 100 }
date: 2026-12-23 20:02:47
tags:
  - 学习
  - Java
---

学到这脑子好痒快要长脑子了

# 内部类

## 成员内部类

>   简单来说就是在类里写一个类，那么这内部类里面也是可以有成员变量， 方法的， 甚至还可以接着写成员内部类

### 创建

```java
public class Test {
    String name;

    public class Inner//控制访问权限也是可以改的
     {
         public void test()
         {
             System.out.println("我是成员内部类");
         }
     }
}
```

成员内部类在调用的时候和成员方法， 成员变量一样。他是对象所有的， 而不是类所有的

### 调用

```java
public class Main
{
    public static void main(String[] args)
    {
        Test t = new Test();//要先创建一个对象
        Test.Inner i = t.new Inner();//然后才能调用成员内部类，他的名称就是 外层.内部类名称
        i.test();//然后就可以调用成员内部类的方法了
    }
}

//输出
我是成员内部类
```

>在成员内部类中，是可以访问到这个内部类的外层变量的， 但是外部是无法访问内部类变量的

```java
public class Test
{
	String name;
	
	public Test(String name)
	{
		this.name = name;
	}
    
	public void test()
    {
        s = name;//此处就会报错， 因为s是内部类的变量
    }
    
	public class Inner
	{
        String s;
		public void test()
		{
			System.out.println("name");//此处成员内部类可以访问到外部的成员变量
			//由于成员内部类是某个对象所有的， 每个对象都有这个类， 这里的name就是依附于对象的， 不同对象的name不同
		}
	}
}
```

### 变量名的重合

this来this去的我都绕晕了， 换个名字取吧。。。。

<iframe src="/demos/java-inner-this-card.html" title="变量重名演示" width="100%" style="border: 0;"></iframe> 

## 静态内部类

也是用`static`, 是属于类的， 因此我们可以直接创建使用

>需要注意的是静态内部类终究是静态的， 他是访问不到外部的非静态内容的

```java
public class Test {
    String name;

    public Test(String name)
    {
        this.name = name;
    }
    public static class Inner
     {
         public void test()
         {
             System.out.println("我是静态内部类");
         }
     }
}

//Main
public static void main(String[] args)
{
    Test.Inner i = new Test.Inner;//静态内部类就不需要提前创建对象
    inner.test();
}
```

## 局部内容类

局部内容类跟局部变量一样， 可以直接在方法里定义， 并且作用范围只能在方法中(用的很少)

```java
public class Test {
    String name;

    public Test(String name)
    {
        this.name = name;
    }
    
    public void hello()
    {
    	class Inner//直接在方法中创建局部内部类
    	{
    		public void test()
    		{
    			System.out.println("我是局部内部类");
    		}
    	}
        
        //使用这个局部类只能在对应的方法里使用
        Inner i = new Inner(); //局部内部类直接使用类名就行
        i.test();
    }
}
```

## 匿名内部类

简单解析一下就是这个类既没有名字， 又是内部的， 所以他是一个“一次性”的类

本质是「子类」或「实现类」， 继承了在创建对象时候`new`那个类型， 可以是继承抽象类， 或者是实现接口

>因此我们可以在方法中使用匿名内部类， 匿名类继承的是它的成员，而 { } 里补的是它没实现的抽象方法。 并且可以直接创建对象进行使用

<iframe src="/demos/java-anonymous-class-card.html" title="匿名内部类演示" width="100%" style="border: 0;"></iframe>

### Lambda表达式（Java 8过后）

如果一个**接口**中有且只有一个待实现的抽象方法， 那么我们就可以把匿名内部类简写成Lambda表达式（和匿名内部类不同， 它只支持接口的简写）

>接口内部可以有多个方法， 但必须有且仅有一个未实现的抽象方法

无参演示：

<iframe src="/demos/java-lambda-card.html" title="Lambda无参演示" width="100%" style="border: 0;"></iframe>

如果有一个参数或者返回值的话

<iframe src="/demos/java-lambda-param-card.html" title="Lambda有参演示" width="100%" style="border: 0;"></iframe>

如果这个表达式中只有一个返回语句， 就可以继续简写

```java
Study s = (a) ->
{
    return "今天学会了" + a;
};//可以简化成
Study s = (a) -> "今天学会了" + a;
//如果参数只有一个， 小括号也可以省去
Study s = a -> "今天学会了" + a;
```

### 方法引用（Java 8过后）

将一个已经实现的方法(这个方法可以是某个类里自己写的成员方法的， 也可以是Java里自带的静态方法)， 直接作为接口中抽象方法的实现（前提是方法的定义要相同）

#### 类::静态方法

```java
//比如在Study这个接口里定义了sum方法
public interface Study
{
	int sum(int a, int b);
}

//这里举例的是Integer里自带的sum静态方法， 之前没有讲过， 可以自己去试一试

//Main
public class Main
{
    public static void main(String[] args)
    {
        Study s = (a, b) -> Integer.sum(a, b);//Lambda表达式
        Study s = Integer::sum;//两个冒号就代表方法的引用
        
        System.out.println(s.sum(a, b));//引用后即使接口里的方法没有子类进行定义也可以使用了
    }
}
```

#### 对象::实例方法

```java
//又比如在Test这个类里
public class Test
{
	public String test()
	{
		return "我是方法的引用";
	}
}
//Study接口改一下
public interface Study
{
    String study();
}

//Main
public class Main
{
    public static void main(String[] args)
    {
        Test t = new Test();//要先创建对象才能使用对应类的方法
        Study s = t::test;//引用Test类的方法
        System.out.println(s.study());//这时接口里的抽象方法就有了意义， 可以引用了
    }
```

#### 构造方法

```java
// Study接口
public interface Study
{
	String study(String str);
}

//Main
public static void main(String[] args)
{
    Study s = str -> new String(str);//Lambda表达式
	Study s = String::new;
    System.out.println(s.study("你好"));
}
```

#### 类::实例方法

```java
//Study类
public interface Study
{
	int study(String str);
}

//Main
public class Main
{
	public static void main(String[] args)
	{
		Study s = str -> str.length();//Lambda表达式
		Study s = String::length;//引用后就可以直接简写成这样
	}
}
```

