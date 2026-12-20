---
title: Java 中级 01｜基本类型包装类
cover: '/img/8C717B4B9C45113288255EEB40ADCB26.jpg'
cover_view: { fit: cover, x: 50, y: 48, zoom: 100 }
date: 2026-12-20 16:29:57
tags:
  - 学习
  - Java
---

>进入Java中级阶段🥳🥳， 又是一个新系列

# 基本类型包装类

​       由于Java是一个面向对象的语言， 所以要当需要把基本类型被当作对象使用的时候就可以把他们包装成对象， 这种方式就叫做包装类， 以下是所有包装类的层次结构：

![image-20261219195330956](image-20261219195330956.png)

## 表示数字的基本类型包装类

-   `byte` -> `Byte`
-   `boolean` -> `Boolean`
-   `short` -> `Short`
-   `char` -> `Character`
-   `int` -> `Integer`
-   `long` -> `Long`
-   `float` -> `Float`
-   `double` -> `Double`

## 使用

```java
//以int为例
public class Main
{
	public static void main(String[] args)
	{
		Integer i = Integer.valueOf(666);//valueOf是装箱的操作
        //等价于 int i = 666;
        //也可以等价于 Integer i = 666;
        
        //int 和 Integer之间也是可以互相使用的
        int a = i;//此处完整的是i.intValue()，intValue是拆箱操作， 可以省去
        int a = i + 10;//也是可以操作的
	}
}
```

**即使使用过程中基本类型包装类和基本类型对象是可以互相使用的， 但其本质还是类！！**

因此， 创建两个数值相同的包装类的时候， 二者并不相等

>需要注意的是， 包装类的过程是有缓存机制的， 他按照数值划分了一个区间， 在这个区间里的数最终得到的都是同一个对象
>
>不同的类的区间是不同的， 比如Integer是-127到128，感兴趣的可以通过IDEA去查找这个区间 

```java
Integer a = 666, b = 666;
int c = 77, d = 77;
System.out.println(a == b);
System.out.println(c == d);

//控制台输出
false
yes
```

## 常用工具方法（以 Integer 为例）

包装类里面自带了很多方法， 以下是比较常用的

```java
Integer.parseInt("42");      // 字符串 → int
Integer.valueOf("42");       // 字符串 → Integer
Integer.toHexString(255);    // "ff" 进制转换
Integer.MAX_VALUE;           // 常量
```

# 特殊包装类

>   以下包装类都没有自动装箱和拆箱的操作， 那么使用过程中的valueof()和intValue()都是不能省略的
>
>   而且对这种不是很常见的数据， 一般都用不上Java， 了解就行

## BigInteger

前面的Integer， Long表达的数据都是有一定范围的，但BigInteger是几乎没有限制的。

因此BigInteger可以用来表示一个很大的数字， 这里我看的视频讲的比较简单， 我就叫ai直接给我生成笔记了，这些方法记不住没关系， IDEA非常智能， 一个`.`所有能用的方法就全出来了

### 创建

`BigInteger` 不能用 `+`、`*` 这些运算符，也不能直接写 `= 123`，它是**对象**，要用方法操作。

```java
import java.math.BigInteger; 是导包语句——告诉 Java：「我要用 BigInteger 这个类，它在 java.math 包里面」
    // 不 import，就得写全名，很麻烦， 再顶部import一下后面就可以使用短名
java.math.BigInteger a = new java.math.BigInteger("100");

// 方式一：用字符串构造（最常用，可以放任意大的数）
BigInteger a = new BigInteger("123456789012345678901234567890");

// 方式二：用常量
BigInteger b = BigInteger.ZERO;   // 0
BigInteger c = BigInteger.ONE;    // 1
BigInteger d = BigInteger.TEN;    // 10

// 方式三：用 valueOf 包一个 long（在 long 范围内时方便）
BigInteger e = BigInteger.valueOf(100);
```

>   注意：用字符串 `new BigInteger("...")` 时，字符串里必须是纯数字，否则会抛异常。

#### 为什么有的类不用 import？

因为平时用的 String、System、Math 这些，都在 java.lang 包里。java.lang 是 Java 自动帮我们导入的包，所以不用手动写 import。
而 BigInteger 在 java.math 包里，不在自动导入范围内，就得自己手动 import。

>   一句话总结：类在 java.lang 里 → 不用导
>
>   在其他包里 → 用了就得 import。

### 基本运算

因为不能直接用运算符，所以要用 `add`、`subtract`、`multiply`、`divide` 这些方法：

```java
BigInteger x = new BigInteger("100");
BigInteger y = new BigInteger("30");

BigInteger sum = x.add(y);           // 加：130
BigInteger diff = x.subtract(y);     // 减：70
BigInteger prod = x.multiply(y);     // 乘：3000
BigInteger quot = x.divide(y);       // 除：3（整数除法，向下取整）
BigInteger rem = x.remainder(y);     // 余数：10

// 一次拿商和余数
BigInteger[] dr = x.divideAndRemainder(y);
// dr[0] 是商，dr[1] 是余数
```

### 比较大小

不能用 `>`、`<`，要用 `compareTo`：

```java
BigInteger m = new BigInteger("100");
BigInteger n = new BigInteger("200");

int cmp = m.compareTo(n);   // 返回 -1，因为 m < n
// 结果规则：m 小 → 负数；相等 → 0；m 大 → 正数

if (m.compareTo(n) < 0) {
    System.out.println("m 比 n 小");
}
// 判断相等用 equals 或 compareTo == 0
boolean same = m.equals(n);
```

### 其他常用方法

```java
BigInteger base = new BigInteger("2");

BigInteger pow = base.pow(10);        // 幂运算：2^10 = 1024
BigInteger abs = new BigInteger("-5").abs();  // 绝对值：5
BigInteger neg = new BigInteger("5").negate(); // 取负：-5

// 最大公约数
BigInteger gcd = new BigInteger("12").gcd(new BigInteger("18"));  // 6

// 质数判断（概率性，但极可靠）
boolean isPrime = new BigInteger("97").isProbablePrime(10);  // true
```

## BigDecimal

浮点类型Float和Double的精度都是有限的， 如果我们要对小数进行精确计算，就可以使用BigDecimal

### 创建

```java
import java.math.BigDecimal;

// 方式一：用字符串构造（最推荐，保证精确）
BigDecimal a = new BigDecimal("0.1");

// 方式二：用 valueOf 包一个 double（会自动转成精确值）
BigDecimal b = BigDecimal.valueOf(0.2);

// 常量
BigDecimal zero = BigDecimal.ZERO;
BigDecimal one = BigDecimal.ONE;
```

>   重点坑：**不要**用 `new BigDecimal(0.1)` 这种传 `double` 的方式！因为 `0.1` 这个 `double` 本身就已经是不精确的 `0.1000000000000000055511151231257827...`，会把这个不精确值原样存进去。
>
>   -   ✅ `new BigDecimal("0.1")` —— 用字符串，精确
>   -   ✅ `BigDecimal.valueOf(0.1)` —— 用 valueOf，精确
>   -   ❌ `new BigDecimal(0.1)` —— 传 double 字面量，不精确

### 基本运算

```java
BigDecimal x = new BigDecimal("10");
BigDecimal y = new BigDecimal("3");

BigDecimal sum = x.add(y);        // 加：13
BigDecimal diff = x.subtract(y);  // 减：7
BigDecimal prod = x.multiply(y);  // 乘：30
BigDecimal quot = x.divide(y);    // 除：会抛异常！
```

**除法这里有个大坑**：`10 ÷ 3` 除不尽，`BigDecimal` 不会像 `double` 那样自动舍入，而是直接**抛 `ArithmeticException`** 异常。

所以做除法时，一般要指定「保留几位小数、怎么舍入」

```java
// 保留 2 位小数，四舍五入
BigDecimal quot = x.divide(y, 2, RoundingMode.HALF_UP);
// 10 / 3 = 3.33

// 保留 4 位小数
BigDecimal q2 = x.divide(y, 4, RoundingMode.HALF_UP);
// 10 / 3 = 3.3333
```

### 比较大小

**不能用 `equals` 判断数值相等**（这是 `BigDecimal` 独有的坑），要用 `compareTo`：

```java
BigDecimal m = new BigDecimal("0.1");
BigDecimal n = new BigDecimal("0.10");

System.out.println(m.equals(n));       // false！因为精度不同，认为不相等
System.out.println(m.compareTo(n));    // 0，因为数值相同

// 判断大小用 compareTo
if (m.compareTo(n) < 0) {
    System.out.println("m 比 n 小");
}
```

>   记住：`BigDecimal` 比数值用 `compareTo`，**不要用 `equals`**。`equals` 会把精度（小数点后位数）也算进去。

### 舍入和格式化

```java
BigDecimal price = new BigDecimal("3.14159");

// 保留 2 位小数，四舍五入
BigDecimal rounded = price.setScale(2, RoundingMode.HALF_UP);
// 3.14

// 常用的舍入模式， 记不住也没关系，IDEA一个.就全出来了
RoundingMode.HALF_UP;   // 四舍五入（最常用）
RoundingMode.DOWN;      // 直接舍去
RoundingMode.UP;        // 直接进位
RoundingMode.HALF_DOWN; // 五舍六入
RoundingMode.CEILING;   // 向上取整
RoundingMode.FLOOR;     // 向下取整
```
