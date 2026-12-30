---
title: Java 中级 06｜泛型
cover: '/img/8C717B4B9C45113288255EEB40ADCB26.jpg'
cover_view: { fit: cover, x: 50, y: 49, zoom: 100 }
date: 2026-12-30 15:44:42
tags:
  - 学习
  - Java
---

# 泛型

前面说过可以用Object去存储变量， 但是后续使用的时候就得用强制类型转换，非常麻烦， 所以就引入了泛型

## 泛型类

创建的时候在类名后面加`<T>`表示这个类里有泛型的使用， 然后对应变量就用T声明（T是Type的缩写）

<iframe src="/demos/java-generic-template.html" title="Java 泛型基础演示" width="100%" style="border: 0;"></iframe>

>因为只有在具体使用对象的时候才能明确具体类型， 所以静态方法里用不了泛型

除此之外， 在`<>`里写`?`通配符意思是这个泛型可以匹配所有类型， 但是写成这样后这个变量就变成Object了

### 定义多个泛型

泛型变量不止可以有一个，如果需要使用多个的话，也可以定义多个。

多个类型变量用**逗号**隔开：

```java
public class Test<A, B, C> {   // 多个类型变量使用逗号隔开， 这里的ABC没有限制， 起什么名字都行， 只要在<>里就行， 只不过一般只有一个的时候就默认写成T
    A a;
    B b;
    C c;
}
```

那么在使用时，就需要将这三个类型都进行明确指定：

```java
public static void main(String[] args) {
    Test<String, Integer, Character> test = new Test<>();   // Java 7过后可以省略其中的类型
    //Character是Char的包装类哈
    
    test.a = "大学英语";
    test.b = 10;
    test.c = '好';
}
```

>使用的时候甚至还可以套娃用。写着太复杂了我估计用的很少我就不演示了。

## 泛型与多态

不只是类， 接口， 抽象类都是支持使用泛型的

```java
//抽象类
abstract class Test<T>
{
	T name;
}

//接口
interface Study<T>
{
	T study(T t);
}

//记录类
record Data<T>(T data)
{}
```

**举例接口使用：**

```java
interface Study<T>
{
	T study(T t);
}

class Test implements Study<String>//这里要写成泛型所指向的类型
{
	@Override
	public String study(String s)//对应接口里的泛型
	{
		return "";
	}
}

//子类也是可以接着用泛型的
static class Test<D> implements Study<D>
{
    @Override
    public D study(D t)
    {
        return "";
    }
}
```

## 泛型方法

当某个方法需要接受的参数类型不确定的时候我们就可以用泛型来表示

`语法结构: 修饰符 <T> 返回类型 方法名(参数...) {}`

```java
public class Main
{
    public static void main(String[] args)
    {
        String s = test("Hello world");
        //也可以调用成Integer a = test(10);
    }

    private static <T> T test (T t)//在返回值类型写<>并填写泛型变量表示这是一个泛型方法
    {
        return t;
	}
}
```

**如果这个泛型方法里没有参数， 推断不出数据类型， 就必须手写**

```java
// 这个方法没有任何参数，但返回类型是 T
public static <T> T getNull() 
{
    return null;
}

// ❌ 编译器不知道 T 是谁，报错
// 要这样写，手动指定类型：
String s = Main.<String>getNull();     // 明确告诉编译器 T = String
Integer i = Main.<Integer>getNull();   // T = Integer
String s = getNull();   // 靠目标类型 String 推断出 T = String
```

## 泛型的界限

用`extends`设置上界

```java
public class Score<T extends Number>//泛型接受的类型参数必须是Number或Number的子类
{
	private String name;
	private String id;
	private T value;
	
	public Score(String name, String id, T value)
	{
		this.name = name;
		this.id = id;
		this.value = value;
	}
}
```

下界也是有的`super`， 但仅限于通配符`?`使用(得是指定类型或是他的父类)

```java
Score<? super Number> s = new Score<>("数据结构与"， "EPo00778", 10);
```

## 类型擦除

先了解以下泛型到底是怎么实现的

对一个默认的泛型使用反编译后会发现`T`都变成了`Object`， 也就是说泛型的底层其实就是Object， 也解释了为什么基本类型不能参与泛型

```java
public abstract class A
{
	abstract Object test(Object t);
}
```

**所以说，类型擦除是什么：泛型只在编译期存在，编译成字节码后，尖括号里的类型信息就被"擦掉"了，运行时只剩原始类型。**

而如果对这个类型设置了上界， 就会从`Object`变成上界定义的类型

```java
public abstract class A<T extends Number>
{
	abstract T test(T t);
}

//编译后, 不会显示在程序里
public abstract class A
{
	abstract Number test(Number t);
}
```

意思就是， 由于类型擦除， 我们在实际使用时， 编译后的代码是进行了强制类型转换的

#### 桥接方法

而这个强制转化是通过**桥接方法**(编译器帮我们生成的)实现的：

```java
public class B extends A<String>
{
	@Override
	String test(String s)
	{
		return null;
	}
}

//编译后
public class com.test.enity.B extendscom.test.enity.A<java.lang.String>//com.test.enity是包名不用在意
{
	public com.test.enity.B();
	java.lang.String test(java.lang.String);
	java.lang.Object test(java.lang.Object);//此处就是桥接方法， 但使用时会调用上面的方法
}

//进行反编译
public class B extends A
{
	public Object test(Object obj)
	{
		return this.test((Integer) obj);//桥接方法调用我们自己写的方法
	}
	
	public String test(string str)//我们自己写的方法
	{
		return null;
	}
}
```

#### 限制

类型擦除机制其实是为了方便后面集合类， 以及兼容老版本的需要， 因此会有一些限制

-   类型判断时， 不允许使用泛型， 只能使用原始类(instanceof)。因为泛型在编译后会转化成具体的类型， 所以运行时是保留不了的
-   泛型类型是不允许创建数组的。 理由同上

## 形变

正常情况下只能子类转换为父类， 泛型`Test<t>`存在以下形变：

-   **协变**： 因为`Integer`是`Number`的子类， 所以`Test<Integer>`同样是`Test<Number>`的子类， 可以直接转化
-   **逆变**： 跟上面相反， `Test<Number>`可以转换为`Test<Integer>`， 前者是后者的子类
-   **抗变**： `Test<Integer>`与`Test<Number>`没有关系， 无法互相转化

而Java中的泛型， 默认是抗变的， 即使二者存在父子关系， 也无法进行转化。而数组是协变的

```java
String[] s = {"aaa", "bbb"};
Object o = s;//编译可以通过
```

其实泛型设定成抗变是比较安全的， 以数组的协变性质进行举例

```java
public static void main(String args[])
{
	String[] s = {"aaa", "bbb"};
	Object o = s;
	o[1] = 666;//此处由于类型是Object[]， 所以任何Object的子类对象都可以塞。 
}
```

这就是协变的坏处：他会导致我们使用错误的类型去仅从存取，编译的时候是不会报错的，但是实际运行的时候就会抛出`ArrayStoreException`异常

除此之外， 使用通配符的时候也会涉及到逆变和协变：

**？ extends**：前面说过他可以限制上界， 匹配所有本身及其子类， 也就类似协变了， 但同样存在风险

```java
Test<? extends Number> tesa = new Test<>(10);//接收到一个Test<Integer>的对象
test.value = 1.5;//理论上由于类型是Number， 那么所有子类都可以接收， 但这种写法根本过不了编译， 协变只能读不能写
```

**？ super**：这里就是逆变性质

```java
Test<? super Number> test = new Test<>(10);
Object o = test.value;//这里就只能用Object来接收了
```

总结一下三者的区别

-   **协变**： 不允许写（除了NULL）， 只能读
-   **逆变**： 允许修改或者添加T及其子类， 但只能读取Object类型的结果
-   **抗变**： 修改和读取都可以

## 函数式接口(Java 8过后)

函数式接口是JDK为我们提供用于Lambda表达式的接口

每个函数式接口都要打上`@Functionalinterface`注释

下面介绍主要的四个函数式接口

>作为新手可能目前用不上， 但是放在项目里还是很好用的， 建议看不懂一定要叫ai给你讲懂

### Supperlier供给型函数式接口

位于`java.util.function`这个包里

这个接口是专门用于供给使用的， 内部只有一个get方法用于获取需要的对象

```java
@Functionalinterface
public interface Supplier<T>
{
	T get();
}
```

使用演示：

<iframe src="/demos/supplier-card.html" title="Java Supplier演示" width="100%" style="border: 0;"></iframe>

### Consumer消费型函数式接口

位于`java.util.function`这个包里

这个接口是专门用于消费某个对象的， 内部是accept方法

```java
@Functionalinterface
public interface Consumer<T>
{
	void accept(T t);
	
	default Consumer<T> andThen(Consumer<? super T> after)//andThen方法是用来连接多个操作的
	{
		Objects.requireNonNull(after);
		return (T t) -> 
		{
			accept(t);
			after.accept(t);
		};
	}
}
```

使用演示：

<iframe src="/demos/consumer-card.html" title="Java Consumer演示" width="100%" style="border: 0;"></iframe>

### Function函数型函数式接口

这个接口消费一个对象， 然后向外供给一个对象（前两个的融合体）

>这个内部有点长， 我就不写出来了， 感兴趣的自己去IDEA看吧， 下面我就直接演示使用了

 <iframe src="/demos/Function-card.html" title="Function演示" width="100%" style="border: 0;"></iframe>

### Predicate断言型函数式接口

接收一个参数， 然后进行自定义判断并返回一个boolean结果

<iframe src="/demos/predicate-card.html" title="predicate演示" width="100%" style="border: 0;"></iframe>

## 判空包装类Optional（Java 8过后）

这个类可以有效的处理空指针问题， 以前需要对null进行特判，现在用Optional类就更方便了

 <iframe src="/demos/optional-basic-card.html" title="optional基础演示" width="100%" style="border: 0;"></iframe>

###  Java 10过后加强

<iframe src="/demos/optional-card.html" title="Optional加强版演示" width="100%" style="border: 0;"></iframe>

