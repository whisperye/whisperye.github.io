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

## 文本块(Java 15后)

>   文本块就是「**所见即所得的字符串字面量**」——用 `"""` 包住，结尾位置定缩进，省掉一堆 `+` 和 `\n`。

改版前在 Java 里拼多行字符串特别痛苦，得用 `+` 一段段连，还要自己写 `\n`、转义双引号：

```java
String html = "<html>\n" +
              "  <body>\n" +
              "    <p>Hello</p>\n" +
              "  </body>\n" +
              "</html>";
```

文本块就是让你用三个双引号 `"""` 把一大段文字原样包起来，所见即所得：

```java
String html = """
              <html>
                <body>
                  <p>Hello</p>
                </body>
              </html>
              """;
```

**1. 结束符决定缩进**

文本块的缩进不是看最前面，而是看**结尾那个 `"""` 的位置**。它前面到行首的空格就是「最小缩进」，会从每行里减掉。所以 `"""` 顶格写最省事：

```java
String text = """
    第一行
    第二行
    """;   
    // 缩进规则：文本块每行前面用于对齐的空格，是否被去掉，取决于结尾 """ 的缩进（取所有行最小缩进）。结尾 """ 顶格 → 空格全保留；结尾 """ 与内容对齐 → 对齐的空格被统一删除。
```

**2.首行换行与空行**
开头的 `""" `后面直接跟内容，结果不会多出一个空行；想要开头空行，就在 `""" `后立刻回车留一行空行。

```java
String a = """
 没有多余开头空行""";          // a == "没有多余开头空行"

String b = """

开头有空行
""";                          // b == "\n开头有空行\n"
```

**3. 引号不用再疯狂转义**

普通字符串里写双引号，得用反斜杠转义，不然编译器会以为字符串到这就结束了：

```java
String json = "{\"name\": \"大飞鱼\"}";   // 每个 " 都要加 \，很啰嗦
```

>   **转义**：用反斜杠 `\` 给一个特殊字符「解除功能」，让它变回普通文字。比如 `\"` 表示「这里真的是一个双引号」，`\\` 表示「这里真的是一个反斜杠」，`\n` 表示「换行」。

文本块里，双引号直接写就行，不用一个个加 `\`：

```java
String json = """
    {"name": "大飞鱼"}
    """;
```

只有一种情况要转义——**连续出现三个引号**，因为会跟结尾的 `"""` 撞车：

```java
String s = """
    他说：\"""你好\"""
    """;     // 想输出三个引号，得写成 \"""
```

**4. 用 `\` 取消换行、`\s` 保留尾部空格**

行尾加 `\`，这一行的换行符就不算数（适合拼长串）；行尾加 `\s`，末尾的空格会保留（否则默认被吃掉）：

```java
String query = """
    SELECT id, name \
    FROM users
    """;
```

**5. 本质还是 String**

文本块编译完就是一个普通的 `String`，跟普通字符串在 `equals`、`+`、`intern` 上都一样，可以放心用 `formatted()`、`stripIndent()` 这些方法。

## 正则表达式

用来规定字符串格式的模式，规则很多， 以下简单介绍

```java
public static void main(String args[])
{
	String str = "oooo";

	boolean s = str.matches("o+");
	//matches方法用于对给定正则表达式进行匹配， 成功为true， 否则为false。 此处的+号表示前面这个字符匹配一次或多次， 此处是匹配的上的
	//所以s = true;
}
```

### 限定符

用来规定指定组件必须要出现多少次的符号

>注意这个指定组件只指限定符前面的子表达式（一个字符或者写成`[]`形式），如果要匹配的字符串不全是这个字符， 在matches里要补全
>
>比如判断`zooooo`里是否 有多个`o`， 就要写成`matches("zo*")`

| 限定符 | 描述                                                         |
| ------ | ------------------------------------------------------------ |
| *      | 匹配前面点子表达式0次或多次                                  |
| +      | 匹配1次或多次                                                |
| ?      | 匹配0次或1次                                                 |
| {n}    | 匹配确定的n次(n为非负整数)                                   |
| {n,}   | 至少匹配n次                                                  |
| {n,m}  | 最少匹配n次最多匹配m次(n <= m，注意逗号和两个数之间不能有空格) |

| 字符形式 | 描述                                                         |
| -------- | ------------------------------------------------------------ |
| [ABC]    | 匹配[]中的所有字符                                           |
| [^ABC]   | 匹配除了[]中字符的所有字符                                   |
| [A-Z]    | 表示匹配一个区间                                             |
| .        | 表示匹配除了(\n, \r)之外的任何单个字符， 相当于[ ^\n\r]      |
| [\s\S]   | 匹配所有。因为\s是匹配所有空白符， 包括换行， \S是匹配所有非空白符， 不包括换行。 |
| \w       | 匹配字母， 数字， 下划线。相当于[A-Za-z0-9_]                 |

## switch

在入门第一节里已经说过switch结构已经简化的不成样子了， 结果老辈子的权威还在增加

>注意Java25之前switch里只能用引用类型的对象， 用基本类型会报错（int之类的）

### 直接进行数据类型的匹配（Java21过后）

```java
public static void test(Object obj)
{
	String t = switch(obj)
	{
		case String s -> "String";
		case Integer i -> "Integer";
		case null -> "null";//甚至还可以直接判断null
		default -> "Other";
	};
    //这个匹配类型后面的变量名用不上， 但是不知道为什么必须要有， 于是后面就又加强了
	System.out.println(type);
}
```

### 变量名的省略（Java22过后）

加强过后匹配对应类型之后不用写变量名直接写`_`就行了， 所以上面的代码就可以改成

```java
public static void test(Object obj)
{
	String t = switch(obj)
	{
		case String _ -> "String";
		case Integer _ -> "Integer";
		case null -> "null";//甚至还可以直接判断null
		default -> "Other";
	};
    
	System.out.println(t);
}
```

### 守卫条件（Java25过后）

也可以叫附加条件， 用`when`, 这个条件可以是任何判断(返回值是boolean类型)

```java
public static void test(String str)
{
	String t = switch(str)
	{
		case String s when s.isEmpty() -> "EMPTY";
		case String s when s.matches("o+") -> "o+";
		case String s when s.contains("AAA") -> "AAA";//contains意思是包含， 应该能理解吧
		default -> "DEFAULT";
	};
	
	System.out.println(t)
}
```

### 记录类型的解构

```java
record Point(int x, int y) {}//Point是一个记录类

public static Integer test(Object obj)
{
	return Switch(obj)
	{
		case Point(int x, int y) -> x + y;//直接输出记录类里的两个参数
		//如果只想用其中一个参数， 就可以把不用的那个用_代替
		case Point(int x, int _) -> x;
		case String _ -> 10;
		default -> 5;
	};
}
```

#### 记录类型里的匹配

```java
record Point(Object data) {}//Point是一个记录类

public static Integer test(Object obj)
{
	return Switch(obj)
    {
		case Point(String s) -> "Point" + "String";//直接对Point这个记录类里的参数进行类型判断
		case Point(Integer s) -> "Point" + "Integer";
		default -> 5;
	};
}
```

