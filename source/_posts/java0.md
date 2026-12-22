---
title: Java 入门 01｜基础语法与数据类型
cover: '/img/java-cover-01-基础语法与数据类型.png'
cover_view: { fit: cover, x: 100, y: 77, zoom: 100 }
date: 2026-12-12 12:56:55
tags:
  - 学习
  - Java
---

>   今日正式开始学习Java，后续学习我大概都会和C或者C++进行对比学习， 所以没学过或者忘记了C或者C++的去把浙大翁恺老师的C语言基础看完了再学比较好哈。🤔
>
>    为了同步进度， 我决定日更，不然后面一堆笔记传上来太乱了😁

# 编译开头

类比c里的

```c
#include <stdio.h>

int main()
{
    
}
```

都是固定动作。c里叫主函数， Java里叫主方法。(需要注意的是Java里的有很多是大写字母，写错一个就会报错，自己写的时候要注意辨别)

但不同的是，Java不需要在主方法末尾写`return 0`,在主方法的大括号里写完所有的操作即可

```java
public class Main
{
	public static void main(String[] args)
	{
        
    }
}
```

话又说回来， 如果你的Java版本是25及以上，就可以把主方法简化成(但还是建议用老版本主方法写，毕竟有些地方更新的没那么快)

```java
void main()
{
    
}
```

# 输出

`printf()` => `System.out.println()`

>   如图所示，Java里输出会按照代码的样式进行输出，自动换行

**例如：**

```c
printf("Yes");
printf("No");

//控制台输出：
YesNo
```

```java
System.out.println("Yes");
System.out.println("No");

//控制台输出：
Yes
No
```

>   同时，Java在输出的时候不需要标识符(%d %s %c等等)，可以直接在括号里写变量名称或数字或字符

```java
int a = 8;
System.out.println(a);
Ststem.out.println(8);
System.out.println("Hello Wolrd");
```

# 常量

C中定义常量一般是在数据类型名称前加`const`, Java则是加`final`

# 数据类型

>   Java中的类型分为两大类：
>
>   基本类型： byte short int long float double char boolean
>
>   引用类型：类， 接口， 数组，枚举， 注解， String

**基本类型：变量直接装值，操作的是值。**

**引用类型：变量里存的不是值本身，而是"对象的地址（引用）"**

## byte

`byte`在Java中可以当作一个数据类型，在c或者c++里都是没有的

一个byte变量占1字节， 表示数的范围在-128到127(刚入门用到的机会比较少)

## float

在Java里将float和double两个数据类型严肃分开

在c中，你可以`float a = 1.1;`或者`double a = 1.1;`都是可以过编译的

而在Java中， 前者会报错，后者可以过编译。此时就需要在数字后面加上一个大写或者小写的f来区分`float a = 1.1f;`或者`float a = 1.1F`

## long

Java里没有`long long`, 只有`long`

## 字符串

>   在c里储存字符串通常用的是char类型的数组， 在c++里用的是string，而在Java里，要用String(S必须大写，否则就会报错。)

>   与C不同， Java和c++里的字符串都可以直接用+拼接,并且+号可以拼接任意类型的变量(数字在前会先进行十进制运算， 数字在后就按照字符串的形式拼接)

```java
String a = "hello ";
String b = "world";
String c = a + b;// c = "hello world"

String d = 5 + 1.5 + a + b; //d = "6.5hello world";
String e = a + b + 5 + 1.5; //e = "hello world51.5";
//也可以通过括号来改变优先级
```

一般来说， 判断两个变量是否相等用`==` , 但如果是比较两个字符串的内容是否相等就要用`equals()`

比如`str1.equals(str2)`(str1和str2都是两个字符串型变量)

equals()是什么呢？就是Object类里自带的一个方法， 后面会讲， 可以先记住

```java
public boolean equals(Object obj)
{
    return (this == obj);
}
```

## bool

c或c++里声明是`bool`,并且值为数字0或false就是假， 值为非0数字或true就是真

在Java里声明就是`boolean`,值只能是true或false

## var(Java 10之后才有)

>   Java里的`var`和c++里的`auto`很像，可以自动识别一个变量的类型

```java
var i = 1；
var i = 2.2;
//此时都是可以过编译的
```

## Object

Object是所有类的父类（父类是什么后面会讲）， 和var有点类似， 它也可以任意识别类型， 但是var后续不能修改， 只能识别一次。

Object变量是可以进行类型之间的转换的

```java
Object o = 10;
o = "abc";//如果换成var就不行
```

## switch结构

在Java14之前switch结构都可以跟C里的switch一样写，Java14之后可以简化

**老版**

```java
public class Main
{
	public static void main(String[] args)
	{
		int score = 9;
		char grade;
		switch (score)
		{
			case 10:
			case 9:
				grade = 'A';
				break;
			case 8:
				grade = 'B';
				break;
			case 7:
			case 6:
				grade = 'C';
				break;
			deefault:
				grade = 'D';
		}
	}
}
```

**简化版**

```java
public class Main
{
	public static void main(String[] args)
	{
		int score = 9;
		char grade;
		
		grade = switch(score)
		{
			case 10, 9 -> 'A';
			case 8 -> 'B';
			case 7, 6 -> 'C';
			default -> 'D';
		};
	}
}

//如果某个情况下有前置操作，就需要在箭头后面加{}
		case 5 -> 
        {
            //前置操作；
            yield 'C'；//延迟操作， 在这之后任何语句都没有用了
        }
```

### 循环结构

在c和c++里面的break和continue都是遵循最近原则， 但在Java里面可以给某一个循环体进行命名， 然后在break或者continue后面加上这个循环体甚至代码块的名字，就可以指定退出某一个循环或代码块

```java
public class Main
{
	public static void main(String[] args)
	{
		outer:for(int i = 0; i < 3; i++)//outer是最大这个循环的名字
       		  {	
       		  	System.out.println("当前i的值为： " + i);
       		  	for(int j = 0; j < 3; j++)
       		  	{
       		  		if(j == 1) break outer;//直接退出大循环，j和i都不会再增加
       		  		System.out.println("当前j的值为： " + j);
       		  	}
	}
}
    
//输出
//当前i的值为： 0
//当前j的值为： 0
```

**对比**

```java
public class Main
{
	public static void main(String[] args)
	{
		for(int i = 0; i < 3; i++)
		{
			System.out.println("当前i的值为： " + i);
			for(int j = 0; j < 3; j++)
			{
				if(j == 1) break;
				System.out.println("当前j的值为: " + j);
			}
		}
	}
}

//输出
//当前i的值为： 0
//当前j的值为: 0
//当前i的值为： 1
//当前j的值为: 0
//当前i的值为： 2
//当前j的值为: 0
```
