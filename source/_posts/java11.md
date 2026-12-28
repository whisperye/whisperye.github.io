---
title: Java 中级 05｜常用工具类
cover: '/img/23F30806F8CBA3292F3C6861FDA0894E.jpg'
cover_view: { fit: cover, x: 50, y: 20, zoom: 100 }
date: 2026-12-28 15:30:50
tags:
  - 学习
  - Java
---

# 常用工具类

工具类一般会内置大量的静态方法， 我们可以通过类名直接使用

（有点像C里的头文件， 只不过这里不用写头文件，有些不在Java.lang这个包里的需要写声明（其实这个也不用记， 在IDEA里会警告你， 然后年Alt + Enter就可以直接给你把声明补上了，太智能了），然后直接通过类加方法进行使用）

## 数学工具类(Math)

他就在`java.lang`里， 不用声明

```java
Math.pow(a, b); //计算a的b次方
Math.abs(a);//求a的绝对值
Math.max(a, b);//最大值
Math.min(a, b);//最小值
Math.sqrt(9);//求算术平方根

//三角函数， Math.PI就是π（救命打不出来只能复制AI的了）
Math.sin(Math.PI);
Math.cos(Math.PI / 2);
Math.tan(Math.PI / 4);

//反三角函数
Math.asin(1);
Math.acos(1);
Math.atan(0);

//对数函数
Math.log(Math.E);//e为底的对数函数， Math.E就是e
Math.log10(100);//10为底的对数函数

Math.ceil(4.5);//向上取整
Math.floor(5.6);//向下取整
Math.round(4.9);//四舍五入
```

## 生成随机数（Random）

代码开头要写声明`import java.util.Random;`

```java
Random ran = new Random();//先创建对象再调用方法
for(int i = 0 ; i < 100; i ++)
{
	System.out.println(ran.nextInt(x) + " ");//创建0-x之间的随机数（左闭右开）， next后面的数据类型可以换， 但是意义不一样， 可以自己去试试
}
```

## 数组工具类(Arrays)

代码开头要写声明`import java.util.Arrays;`

### 数组转字符串输出

**一维数组用 `toString`**

直接 `System.out.println(arr)` 输出的是数组的哈希码（地址），要用 `Arrays.toString(arr)` 才能输出内容：

```java
int[] arr = new int[]{1, 4, 5, 2, 3, 6, 9, 7, 0};
Arrays.toString(arr);
// 输出 [1, 4, 5, 2, 3, 6, 9, 7, 0]
```

**多维数组用 `deepToString`**

多维数组如果还用 `toString`，返回的还是哈希码，必须用 `deepToString`：

```java
int[][] array = new int[][]{{2, 8, 4, 1}, {9, 2, 0, 3}};
System.out.println(Arrays.deepToString(array));
// 输出 [[2, 8, 4, 1], [9, 2, 0, 3]]
```

### 排序 sort

**整体排序**（从小到大）：

```java
Arrays.sort(arr);
```

**区间排序**（对第 0 到第 4 个数排序，左闭右开）：

```java
Arrays.sort(arr, 0, 5);
```

###  填充 fill

把数组中的每个元素都替换成 `x`：

```java
Arrays.fill(arr, x);
```

### 拷贝数组

**copyOf**：把 `arr` 的前 `x` 个元素拷贝给新数组；若 `x` 大于原数组长度，多余部分补默认值：

```java
int[] copy = Arrays.copyOf(arr, x);
```

**copyOfRange**：拷贝第 `a` 到第 `b - 1` 个元素（左闭右开）：

```java
int[] copy = Arrays.copyOfRange(arr, a, b);
```

**arraycopy**：把 `arr` 从下标 0 开始的 5 个数，复制到 `target` 的下标 1 开始的位置：

```java
int[] target = new int[10];
System.arraycopy(arr, 0, target, 1, 5);
```

### 二分搜索 binarySearch

对一个**有序数组**，可直接用二分搜索快速找到元素位置（下标从 0 开始）：

```java
int[] arr = {1, 2, 3, 4, 6, 8, 9};
Arrays.binarySearch(arr, 6); // 返回 6 所在的位置
```

###  判断数组内容是否相等

**一维数组用 `equals`**：

```java
int[] a = new int[]{1, 2, 3};
int[] b = new int[]{1, 2, 3};
boolean c = Arrays.equals(a, b);
```

**多维数组用 `deepEquals`**：

 a、b 换成多维数组时，把 `equals` 换成 `deepEquals`

## 日期相关类

居然还有时区讲解环节， 这不巧了吗我高中选的物化地， 不知道什么是时区的话自己去看看地理课吧

UTC就是世界标准时间， UTC+0就是零时区， 格林威治时间， 以这个为中心， 东加西减，那么北京时间就是UTC+8（东八区）, 被称为中国标准时间， 西六区就是UTC-6， 中部标准时间

### Date类

Java里提供了`Date`类来进行存储时间

代码开头要写`import java.util.Date;`声明

#### 创建 Date 对象并输出

```java
public static void main(String[] args) {
    Date d = new Date();
    System.out.println(d);
}
// 输出：Fri Dec 25 11:47:29 CST 2026
```

-   `new Date()` 创建一个表示当前时间的 Date 对象。
-   直接打印时，会调用 `toString()` 方法，输出格式为：星期 + 月份 + 日期 + 时间 + 时区 + 年份。

#### 格式化输出

```java
System.out.println(d.toLocaleString());
// 输出：2026年12月25日 11:47:29
```

`toLocaleString()` 会按照本地化格式输出，更符合日常阅读习惯。

#### 时间戳输出

```java
System.out.println(d.getTime());
```

`getTime()` 返回一个 long 类型的值，表示从 1970 年 1 月 1 日 00:00:00（UTC）到当前时间的毫秒数。这个数字人看不懂，但电脑看得懂。数值越大，时间就越靠后（越晚）。

#### 比较时间先后

```java
Date d1 = new Date(125, 7, 1, 12, 0, 0); // 2025年8月1日 12:00:00
Date d2 = new Date(123, 7, 1, 12, 0, 0); // 2023年8月1日 12:00:00

System.out.println(d1.after(d2));    // true，d1 是否晚于 d2
System.out.println(d1.before(d2));   // false，d1 是否早于 d2
System.out.println(d1.compareTo(d2));// 大于0：d1 晚；小于0：d1 早；等于0：相同
```

构造方法 `new Date(年, 月, 日, 小时, 分, 秒)` 的参数含义：

| 参数             | 说明                                             |
| :--------------- | :----------------------------------------------- |
| 年               | 要减掉 1900。例如 `125` 表示 2025 年，所以很麻烦 |
| 月               | 从 0 开始算，`7` 表示 8 月                       |
| 日、小时、分、秒 | 正常取值                                         |

**Date 类里有很多构造方式，可以按自己想定义的格式去调用，具体可以在 IDEA 里探索，不用刻意记全。**

#### 三种比较方法

| 方法               | 返回值  | 含义                              |
| :----------------- | :------ | :-------------------------------- |
| `d1.after(d2)`     | boolean | d1 是否晚于 d2                    |
| `d1.before(d2)`    | boolean | d1 是否早于 d2                    |
| `d1.compareTo(d2)` | int     | 正数：d1 晚；负数：d1 早；0：相同 |

然而， Date类现在已经被标记成过时了， 我们要引入新的类

### Calendar类

也要声明`import java.util.Calendar;`

他也有很多方法， 也不详细介绍了， 最终还是被过时的

```java
Calendar ca = Calendar.getInstance();//获取当前时间
ca.set(2025, Calendar.NOVEMBER, 1);//也可以自己设置日期， 但月份还是0-11，也可以直接用前面的格式直接大写写月份
Date time = ca.getTime();//设置好后就可以直接生成一个Date对象了
```

### SimpleDateFormat类

声明`import java.util.SimpleDateFormat;`

作用就是把日期格式化

```java
SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
System.out.println(f.format(new Date()));
//输出的就是2026-12-25 06:30:33
```

小括号里写的就是我们需要的格式， 规则如下：

| 符号 | 描述       | 示例                                                         |
| ---- | ---------- | ------------------------------------------------------------ |
| y    | 年份       | yyyy（四位数年）<br />yy（两位数年)                          |
| M    | 月份       | MM（两位数月， 如01）<br />MMM（简写月名， 如Jan）<br />MMMM（全名， 如January） |
| d    | 日         | dd（两位数日， 如09）<br />d（无前导零）                     |
| H    | 24小时制   | HH(两位， 如08）<br />H（无前导零）                          |
| h    | 12小时制   | 同上                                                         |
| m    | 分钟       | 同上                                                         |
| s    | 秒         | 同上                                                         |
| S    | 毫秒       | SSS（三位， 如123）                                          |
| a    | 上午或下午 | AM或PM                                                       |

### 新增常用日期类（Java 8过后， 推荐使用）

以下几个核心类都位于`java.time`包里面

（神人吧哪来这么多时间， 能看懂不就行了。设计到时区的不用深究， 掌握最基本的前三个我觉得就够了， 后面的东西越看越绕我都直接叫ai给我写了）

#### LocalDate

表示没有时间部分的日期， 只有年月日（如：2024-04-27），这个时候年份可以不用对照1900年， 年份是1-12， 也可以调用英文大写

##### 对象的创建

```java
LocalDate date = LocalDate.now();//需要内部静态方法创建对象（new不了）, 获取当前时间

LocalDate date1 = LocalDate.Of(2025, 2, 1);//或者用of方法对日期进行设定， 这里的2可以换成Month.FEBRUARY

LocalDate date2 = LocalDate.OfYearDay(2025, 240)//获取2025年的第240天， 格式不变， 这里date2输出来就是2025-08-28
```

##### 常用内部方法

###### 获取

`date.getMonth()`获取月份的英文

`date.getMonthValue()`获取月份数字

`date.getYear()` 获取年份

`date.getDayOfYear()`得到这个日期是今年的第几天

`date.getDayOfMonth()` 得到这个日期是这个月的第几天

`date.getDayOfWeek()`得到这个日期是这个周的星期几（MONDAY等）

###### 计算

`date.plusDays(x)` 往date这个日期往后加x天， Days可以换成Months， Years， 加完要用一个新的对象去接受， 本身是不能被改变的

`date.minusDays(x)` 规则同上

`date.withYear(X)` 直接把该日期的年份改成x， 后面同样可以换成Months或者Days， 也是一个新对象

#### LocalTime

表示没有日期部分的时间， 只有时分秒（如14:30:00)

##### 创建

```java
LocalTime t = LocalTime.now();//现在的时间
LocalTime t1 = LocalTime.of(12, 30);//指定时分
LocalTime t2 = LocalTime.of(12, 30, 0);//指定时分秒
LocalTime t3 = LocalTime.of(12, 30, 0, 0);//指定时分秒和纳秒(不是毫秒， 1秒 = 1e9纳秒)
LocalTime t4 = LocalTime.MAX;//LocalTime最大支持时间， 也就是23:59:59.999999999
LocalTime t5 = LocalTime.MIN;//LocalTime最小支持时间， 也就是00:00
LocalTime t6 = LocalTime.MIDNIGHT;//午夜， 也是00:00
LocalTime t7 = LocalTime.NOON;//中午， 12:00
```

##### 内置方法

`t.getHour()` 获取当前时间的小时数字， Hour换成Nano就是获取纳秒数字，Minute就是分钟数， Second就是秒数

`t.plusHours(x)`和`t.minusHours(x)`和`LocalDate`规则是一样的

#### LocalDateTime

表示日期和时间的结合，没有时区信息（如2024-04-27T14:30:00）

>LocalTime和LocalDate的结合体

##### 创建

-   创建的时候也是可以用now获取当前时间或者用of指定时间

-   此外， 还可以通过`atDate`或者`atTime`结合LocalTime和LocalDate来使用

    ```java
    LocalDateTime t1 = LocalTime.now().atDate(LocalDate.now());
    
    LocalDateTime  t2 = LocalDate.now().atTime(10, 2, 15);//now也可以直接写对应格式进行设定
    
    LocalDateTime t3 = LocalDate.now().atTime(LocalTime.now());
    ```

-   创建后也可以通过`toLocalTime`和`toLocalDate`把`LocalDateTime`类型变量转化成`LocalTime`和`LocalDate`

    转化后就是去掉了另一半数据的新对象

get和plus和minus方法也是一样的调用， 里面的参数就是前两者的综合， 有Year， Month， Day， Hour， Minute， Second， Nano

#### DateTimeFormatter

和`SimpleDateFormat`类似， 将日期进行格式化

##### 1. 字符串 → 日期：`parse`

要把字符串转成日期对象，先建一个格式化工具，再用 `parse` 按指定格式转换：

```java
// 先创建日期格式化工具
DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");//这里的格式可以自己改
// 用 parse 按指定格式转换
LocalDateTime now = LocalDateTime.parse("2025-01-01 01:18:22", formatter);
System.out.println(now);
```

##### 2. 另一种写法：`parse` 返回 `TemporalAccessor`

也可以直接用 `DateTimeFormatter` 的 `parse` 来转，但它返回的是 `TemporalAccessor` 类型——这是我们之前认识的那几种日期对象的**公共父接口**。

注意：它的具体实现类不是我们想要的类型，而是别的实现类。不过日期类同样有 `from` 转换方法，可以再转回来：

```java
DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
// 用 from 把 parse 返回的 TemporalAccessor 转成对应日期对象
LocalDateTime time = LocalDateTime.from(formatter.parse("2025-01-01 01:18:22"));
```

##### 3. 日期 → 字符串：`format`

反过来要把日期转成格式化字符串，也跟之前一样，直接用 `format` 方法：

```java
DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
System.out.println(formatter.format(LocalDateTime.now()));
```

####  OffsetDateTime

携带偏移值的日期类

它相比 `LocalDateTime` 多了一个**时区偏移值**，创建方式还是一样的：

```java
OffsetDateTime time = OffsetDateTime.now();
// 也可以直接用 LocalDateTime 补全偏移信息来创建
OffsetDateTime time = LocalDateTime.now().atOffset(ZoneOffset.UTC);//这里的偏移值格式很多， 可以进行+-， 并且除了UTC还有GMT， 或者地区名/城市名（比如Asia/Shanghai）等等
```

#### ZoneId

可以用来把时区转换成具体时间

不只是 `OffsetDateTime`，之前那几个类型也都能在创建时传入时区：

```java
LocalDate date = LocalDate.now(ZoneId.of("UTC+0"));   // 直接指定 UTC 时区
LocalDateTime time = LocalDateTime.now(ZoneId.of("UTC+0"));
OffsetDateTime offset = OffsetDateTime.now(ZoneId.of("UTC+0"));
```

虽然上面几种类型都允许传时区、生成的时间也确实是对应时区的时间，但**它们内部不保存时区设置**——得到的只是「那个时区的时间」而已。

但 `OffsetDateTime` 内部**会保存时区**，可以通过 `getOffset()` 拿回来：

```java
OffsetDateTime offset = OffsetDateTime.now(ZoneId.of("UTC+5"));
// 返回一个 ZoneOffset 对象，包含时间偏移量信息
System.out.println(offset.getOffset());
// 时区为 UTC 标准时区时打印 Z，其他时区打印 +05:00 这种
```

注意这个时间偏移量能精确到秒，不是只能按小时来：

```java
OffsetDateTime offset = OffsetDateTime.now(ZoneId.of("UTC+05:00:02"));
System.out.println(offset);   // 2025-07-08T15:52:39.926356+05:00:02
```

#### ZoneDateTime

表示带有时区的日期和时间（如2024-04-27T14:30:00+08:00[Asia/Shanghai]）

同样可以用now创建， 也可以用`ZoneId.of()`进行设定

#### Instant

返回时间戳（神知道他是怎么来的， 但是在电脑系统里面很好用）

 他的输出默认是格林威治时间

```java
Instant instant = Instant.now();
Instant.ofEpochSecond(1);      // 通过时间点创建，这里是 1970-01-01 0:00:01
Instant.ofEpochSecond(0, 1);   // 可以精确到纳秒
System.out.println(instant);

// Instant → Date
Date date = Date.from(instant);

// Date → Instant
Instant instant = date.toInstant();

// 转成系统默认时区
ZonedDateTime zoned = instant.atZone(ZoneId.systemDefault());

// 转成指定时区
ZonedDateTime shanghai = instant.atZone(ZoneId.of("Asia/Shanghai"));

// 转成偏移时间
OffsetDateTime offset = instant.atOffset(ZoneOffset.UTC);

//还支持运算
Instant later = instant.plusSeconds(3600);        // +1 小时
Instant before = instant.minus(Duration.ofDays(1)); // -1 天
boolean isAfter = instant.isAfter(before);        // 比较先后
```

并且它内部**不存任何获取日期时间信息的方法**——像是一个「砍掉所有功能、只用于保存时间」的 `LocalDateTime` 对象。

#### Duration和Period

这两个类用来表示时间段， 还可以计算时间差

区别就是Duration可以精确到秒和纳秒， Period只能精确到天

```java
Duration duration = Duration.ofSeconds(1);   // 表示相差 1 秒
// 通过 between 计算两个时间的差值
Duration.between(LocalTime.now(), LocalTime.now().plusDays(1));
Period period = Period.ofDays(1);            // 表示相差 1 天
```

##### 取值与加减

```java
// Duration 拆成时分秒
long hours = duration.toHours();
long minutes = duration.toMinutesPart();
long seconds = duration.toSecondsPart();

// Period 拆成年月日
int years = period.getYears();
int months = period.getMonths();
int days = period.getDays();

// 加减到日期/时间上
LocalDateTime newTime = now.plus(duration);
LocalDate newDate = date.plus(period);
```

#####  计算差值时注意匹配类型

`Duration.between` 和 `Period.between` 的参数类型要匹配，否则可能报错：

```java
// Duration：适合 Instant、LocalTime、LocalDateTime 等（含时间的）
Duration d = Duration.between(startTime, endTime);

// Period：适合 LocalDate（只有日期，没有时分秒）
Period p = Period.between(startDate, endDate);
```
