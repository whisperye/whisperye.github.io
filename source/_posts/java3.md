---
title: Java 入门 04｜包和访问控制权限
date: 2026-12-16 11:03:49
cover: '/img/C72201645C1B2B3B9F3797DCCD5323FC.jpg'
cover_view: { fit: contain, x: 50, y: 50, zoom: 100 }
tags:
  - 学习
  - Java
---

# 包

包的作用是区分类的位置， 因为随着程序不断变得复杂， 类也会越写越多， 然后我们就可以用包来进行分类整理

## 命名

通常是英文与数字的组合， 最好是域名的格式(比如baidu.com， 那么包的名字就叫做com.baidu)

而且这个包的名字长度可以很长， 可以加很多个`.`, 比如`com.test.unit.test1`同时文件夹也会跟着`.`的数量增加

比如包的名字叫做com.test, 那么在文件夹里就会是这样的

```
.
├── （上一级）
└──	com/
	  └── test/     

```

## 放入

有了包过后， 我们就要把Main和创建的类放进包里， 此时需要注意的是进入包过后， 这个类的第一行要加上`package + 所在包的名字`

比如， 我们把Main放入com.test这个包里去

```java
package com.test;//表明Main在com.test这个包里面

public class Main
{
    public static void main(String[] args)
    {
        
    }
}
```

## 导入

>   在不同包进行类的使用时， 要进行导入。
>
>   此时又引入了一个新关键词**import**

比如说， 我们把Person类放在com.test.enity这个包里面去， 把Main放在com.test里面去

```java
package com.test;

import com.test.enity.Person;//此处就叫做导入Person

import com.test.enity.*;//此处会导入这个包里的所有类。 重点在星号（*）

public class Main
{
	public static void main(String args[])
	{
		Person p = new Person();
	}
}
```

### 注意事项

在不同的包里， 类名是可以相同的， 但在Main里进行导入的时候如果两个都导入了就会产生歧义， 这时我们就需要在类名之前添加包名来进行区分

>需要注意的是， 在Main里， 定义数据类型也是调用了类的(它属于`Java.lang`(编译器默认调用，不需要我们在类的开头进行调用）， 如果类的名称重复了， 就在自定义的类前面加包名,  数据类型前加`JaVa.lang.`

例如：

假如我在com.test.unity这个包里定义了`String`这个类

```java
package com.test;

import com.test.unity.*;

public class Main
{
    public static void main(String[] args)//括号部分改成(Java.lang.String[] args)
    {
        String s = new String(); //改成com.test.unity.String s = new com.test.unity.String();
    }
}
```

# 访问控制权限

我们可以对成员变量，成员方法， 静态方法， 静态变量甚至是类指定访问权限， 而对于不同的访问权限， 有着不同程度的访问限制

## private

私有， 标记为私有的内容无法被除了当前类以外的任何位置访问

## 默认

什么都不写， 默认情况下， 只能被类本身和同包的其他类访问

## protected

受保护， 标记为受保护的内容可以被类本身和同包中的其他类访问， 也可以被子类访问（子类是新知识， 还没学）

## public

公共， 可以在任何地方被访问

## 总结

建议自己在IDEA里面多试一下这几个访问权限的区别， 这里就不作演示了

| 访问权限        | 当前类 | 不同包下的子类 | 不同包下的类 | 同一个包下的类 |
| :-------------- | :----- | :------------- | :----------- | :------------- |
| public          | ✓      | ✓              | ✓            | ✓              |
| protected       | ✓      | ✓              | ✗            | ✓              |
| 默认（default） | ✓      | ✗              | ✗            | ✓              |
| private         | ✓      | ✗              | ✗            | ✗              |

## 补充静态导入

对于一个类里面的静态属性， 可以直接进行静态导入

```java
//Main
import static com.test.enity.Test.str;//直接静态导入静态属性

public class Main
{
	public static void main(String[] args)
	{
		str = "hello world";//静态导入后的变量可以直接使用， 用法就类似于在Mian这个类里面用了
	}
}

//Test类
package com.test.enity;

public class Test
{
    statuc String str;
}
```

