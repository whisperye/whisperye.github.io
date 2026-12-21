---
title: Java 中级 02｜数组和字符串深入
cover: '/img/8DFB6FA66872D95C86A64C4239599F49.jpg'
cover_view: { fit: cover, x: 50, y: 67, zoom: 100 }
date: 2026-12-21 21:33:18
tags:
  - 学习
  - Java
---

# 数组

>   数组在C和C++里也有， 概念我就不多说了， 只不过在这三种语言里使用的方式都不太一样

在Java里， 数组类型本身是类， 但编程不可见（底层是C++， 源码里看不到， 在运行的时候动态创建）， 所以他是以对象的形式存在的， 所以创建的时候要用`new`

## 一维数组

### 创建

```java
public static void main(String[] args)
{
    //创建一个新数组的时候， 要指定长度
	int[] a = new int[10];//[]代表这是一个一维数组
    
    //也可以按c语言的形式创建，不推荐
    int a[] = new int[10];
    
    //或者直接把数组里的元素写出来
    int[] a = new int[]{23, 3, 4, 5, 6};
    int[] a = {23, 3, 4, 5, 6};//是上面版本的简写
    
    //由于数组本身是一个类， 而所有的类都是Object的子类， 所以可以用Object进行接收， 也就是向上转型
    Object obj = a;
}
```

创建后的每个位置都有默认值，如果是引用类型就是null， 基本类型就是0， boolean就是false

### 访问

规则和C类似， 从a[0]开始是第一个数字

### 遍历

```java
//跟c一样， 有两种遍历方式
for(int i = 0; i < a.lenth; i++)
{
	String element = a[i];
	System.out.println(element);
}

//简写
for(String element : a)
{
	System.out.println(element);
}
```

>   需要注意的是， 对于基本类型包装类的数组， 是不支持自动装箱和拆箱的， 那么普通数组和基本类型包装类的数组之间就不能互传

**忘记什么是基本类型和引用类型可以去入门第一节的数据类型看看**

由于基本类型与应用类型不同， 所以int类型的数组是不能被Object类型的数组变量接收的(和前面不一样， int[]是数组， 是引用类型， Object是所有引用类型的父类， 可以接收， 而int是基本类型， 不是Object的子类)

```java
public static void main(String[] args)
{
	//基本类型不能用Object接收
	int[] a = new int[10];
	Object[] arr = a;//这里就会报错， 想用int就得用Integer
	
	Integer[] a = new Integer[10];
	Object[] arr = a;//可以使用，向上转型
	
	//引用类型可以用Object接收
	String[] a = new String[10];
	Object[] arr = a;
    
    //引用类型也支持向下转型(强制类型转换)
    Object[] arr = new Object[10];
    String[] a = (String[]) arr;
}
```

## 多维数组

这里定义的时候放了几个`[]`他就是几维数组， 下面以二维数组为例进行介绍

### 创建

```java
public static void main(String[] args)
{
	int[][] array = new int[3][2];
}
```

### 遍历

多维数组的遍历主要靠的是嵌套for循环， 我主要想演示的是简便写法的循环， 因为我用的比较少🤔

<iframe src="/demos/java-2d-array-card.html" title="Java 二维数组遍历演示" width="100%" style="border: 0;"></iframe> 

## 可变长参数

本质是一个大小可以变的数组， 用`...`实现

### 创建

```java
public static void test(String... text) 
{
    for(String s : text)
    {
  		Sysyem.out.println(s);
    }
}
```

调用的时候想传几个传几个,一个不传也行:

```java
test();          // 0 个 → 0
test(1);         // 1 个 → 1
test(1, 2, 3);   // 3 个 → 6
```

### 本质

方法里面,`test` 就是一个普通的 `String[]`。

你写 `test(1, 2, 3)`,编译器偷偷帮你打包成 `new String[]{1, 2, 3}` 再传进去。

所以直接传数组,效果一样:

```java
int[] arr = {10, 20, 30};
test(arr);   // 等价 sum(10, 20, 30)
```

### 注意事项

**1. 多参数时必须放最后**

```java
void f(String name, int... scores) {}  // ✅
void f(int... scores, String name) {}  // ❌ 报错
```

**2. 只能有一个**

```java
void f(int... a, String... b) {}  // ❌ 报错
```

**3. 就是数组,所以空数组、数组都能传**

### 最后解释args

我们第一节编译开头没有讲`public static void main(String[] args)`里面的`args`到底是啥， 现在看来就是一个`String`数组， 来接收外部参数， 目前还用不上

# 字符串

前面简单介绍过， 此处更加深入了解

>Java中的字符串和C不太一样， C是用数组进行存储的， 而且可以改变， Java中的字符串就是用String，是一种引用类型， 并且一旦定义就不能改变

## 创建

```java
String str = newString("Hello World");
//newString()可以省去,但有点区别， 区别在哪不重要， 重要的是知道在比较字符串是否相等的时候用equals()就行了， 想深究的话得去找视频讲解
```

## 自带方法

自带的有很多， 下面记的比较常用

### 获取长度

跟C一样， 用lenth, 获取字符的数量

```java
int n = str.lenth();

//还有一种看起来很奇怪的写法， 虽然很莫名其妙但IDEA是支持的
int m = "hello world".lenth();
```

### 裁剪substring

```java
String str = "hello world";
String s1 = str.substring(6);//表示从第零个开始切掉六个字符， 最后s = "world"
String s2 = str.substring(0, 5);//表示从第零个开始切五个出来给s2， 最后s2 = "hello"
```

### 分割split

```java
String str = "hello world";
String[] s = str.split(" "); //表示按照“ ”进行分割， 最后以数组的形式返回风格后的几个部分， s = [hello, world]
```

### 字符串与字符相互转换toCharArray

```java
String str = "hello wolrd";
char[] c = str.toCharArray();
//c = [h, e, l, l, o,  , w, o, r, l, d]
//注意空格也算一个字符

//要拼接起来就直接新建以一个String对象就可以了
String s = new String(c);
//s = "hello world"
```

### 判断是否是空isEmpty()

这不算个新方法， C++里有， 就是拼写上有点不同

```java
boolean a = str.isEmpty();
//空就是true， 非空就是false
```

### 替换replace

哦哦只说了不能更改没说不能替换啊哈哈哈哈哈

```java
String str1 = "hello wolrd";
String str2 = str1.replace("hello", "goodbye");//意思是把str1里的"hello"替换成"goodbye", 有几个就会换几个
//str2 = "goodbye world"
```

## StringBuilder

由于每次对字符串进行`+`或者`+=`都会创造一些中间垃圾对象浪费内存， 浪费时间

我们就直接引入`StringBuilder`来存储变化的字符串，他的本质其实就是一个可以扩容的字符数组， 一个可变的`char []`,可以进行的操作也有很多， 感兴趣的可以自己去探索一下， 以下是常用的三个操作

### 追加append

直接接在字符串的最后面， `String`、`char`、`int`、`long`、`double`、`boolean`、`Object`（内部调 `String.valueOf`）等都 会自动转化成字符串接在后面

```java
StringBuilder b = new StringBuilder();
b.append("hello");
b.append("world");
```

### 插入insert

`s.insert(n, 任意类型数据)`

把双引号里的字符串插在从第零位开始数第n位的前面，规则同上 

```java
StringBuilder s = new StringBuilder("helloworld");
s.insert(5, ", ");   // "hello, world"
s.insert(0, ">> ");  // ">> hello, world"
```

### 删除delete

`delete(int start, int end)` 删除 **[start, end)** 左闭右开区间

```java
StringBuilder sb = new StringBuilder("hello, world");
sb.delete(5, 7);       // 删掉 ", " → "helloworld"
sb.deleteCharAt(0);    // 删单个字符 → "elloworld"
```

## Java 11后字符串加强方法

由于字符串本身是不可变的， 所以返回的还是一个新的字符串对象，还是会有垃圾中间值存在

### strip

用来去除空格

```java
String str = "  hello world   ";
String s = str.strip();//去除前后
s = "hello world"
String s1 = str.stripLeading();//只去除前面
s1 = "hello world   "
String s2 = str.stripTrailing();//只去除后面
s2 = "  hello world"
```

### isBlank

用来判断一个字符串是否**全**是空格， 如果是个空串也会返回true

```
String s = "";//s.isBlank()为true
String s1 = "    1    ";//s1.isBlank()为false
String s2 = "    ";//s2.isBlank()为true
```

### repeat

复制字符串

```java
String s = "ABC";
String str = s.repeat(5);//复制s的内容五次给str
str = ABCABCABCABCABC
```

