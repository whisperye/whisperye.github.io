---
title: Java 入门 05｜封装，继承和重写
cover: '/img/22BF385611C708BD4D676F467D563F4E.jpg'
cover_view: { fit: cover, x: 0, y: 70, zoom: 100 }
date: 2026-12-17 16:36:28
tags:
  - 学习
  - Java
---

# 封装

是一种思想， 简单来说就是「私有字段 + 公有方法」， 对数据进行隐藏， 用来保证数据的安全性, 通过访问控制权限的字串进行实现

```java
// Person
public class Person
{
	private String name;
	private int age;
	private String gender;//以上变量全部私有于Person这个类
    
    //字段私有之后，靠成对的「读方法（getter）+ 写方法（setter）」来访问
    
    //setter
    public void setName(String name) 
    { 
        this.name = name; 
    }  
    public void setAge(int age) 
    { 
        this.age = age;
    }
    public void setGender(String gender) 
    {
        this.gender = gender; 
    }
    
    //getter
    public String getName()
    { 
        return name;
    }          
    
    public int getAge()
    {
        return age;
    }
    public String getGender() 
    { 
        return gender;
    }
    
	
    //更加简便的话， 可以用构造方法, 代替以上的setter， 后续读取和使用还是需要调用getter的， 不能省去
    public Person(String name, int age, String gender) 
    {
        this.name = name;
        this.age = age;
        this.gender = gender;
	}
}
```

与之一一对应的Main

```java
public class Main 
{
    public static void main(String[] args) 
    {
        // 1. 创建对象
        Person p = new Person();

        // 2. 用单独的 setter 一个一个赋值
        p.setName("小明");
        p.setAge(20);
        p.setGender("男");

        // 3. 用 getter 读取
        System.out.println(p.getName());    
        System.out.println(p.getAge());     
        System.out.println(p.getGender()); 
        
        
        //或者用构造器在new 的时候一次性赋值
        Person p = new Person("小明", 20, "男");

        // 用 getter 读取
        System.out.println(p.getName());    
        System.out.println(p.getAge());     
        System.out.println(p.getGender());  
    }
}
```

# 继承（extends)

如果几个类之间有很多相同的属性， 这个时候就可以把他们封装在一起， 创建一个父子类， 「子类自动拥有父类的非私有成员（字段和方法）」就叫做继承

但不是所有的类都能被继承，如果这个类被`final`修饰， 他就不能被继承 

## 使用

```java
//Person类
public class Person
{
    public String name;
    public int age;
    public String gender;
    
    public void hello()
    {
        System.out.println(name + " " + age);
    }
}

//Student类
public class Student extends Person//代表继承了Person的公共属性
{
    
    public void study()
    {
		System.out.println(name + " " + gender);//调用父类Person中的变量
        System.out.println("我要学Java");//Student自己的语句
    }
}
```

## 子类在定义时也可以被当作父类来使用

```java
//Main
public class Main
{
    public static void main(String[] args)
    {
        Person p = new Student("小明", 20, "男")；//此时的p是被当作父类对象来使用的
        p.hello();//只能访问父类的内容
        
        
        //或者， 也可以对被当作父类使用的子类对象进行强制类型转换， 但前提是这个变量是对应的子类
        Person p = new Student("小明", 20, "男");
        Student s = (Student) p;
        s.study();
        
    }
}
```

## 注意事项

### 在子类创建对象时， 一定要调用父类的构造方法

原因很简单， 子类继承了父类的字段， 一定先把父类的部分先初始化， 再对自己的部分进行操作， 而在子类调用父类的关键字就是`super`, 类似`this`的用法

#### 父类只有无参构造器

这个时候在子类构造器里可以不用super进行调用， 因为会默认使用

#### 父类含有有参构造器

这个时候就必须要进行调用， 并且 在子类构造器里面super的位置必须是第一行， 否则就会报错

同时， super和this两个关键字只能二选一， 不能同时出现在一个构造器里(Java25过后取消限制)

```java
class Animal {
    private String name;

    public Animal(String name) {
        this.name = name;
    }
}

class Dog extends Animal {
    public Dog(String name) {
        super(name);    // 必须显式调父类有参构造器，否则报错
    }
}
```

如果一个父类里有多个构造器， 此时不需要初始化所有构造器， 按需初始化即可， 但至少要初始化一个构造器(有参无参均可)

## 子类中是可以定义与父类中同名的变量的

二者不会冲突， 各自享有一片内存空间， 不会覆盖

#### 在调用的时候采取就近原则

在子类调用就用子类的变量， 在父类调用就用父类的变量

#### 如果要在子类调用父类的变量

就在这个变量之前加上`super.`

```java
//Person类
public class Person
{
    public String name;
    public int age;
    public String gender;

    public Person(String name, int age, String gender)
    {  
        this.name = name;
        this.age = age;
        this.gender = gender;
    }
}

//Student类
public class Student extends Person
{
    String name = "小红";

    public Student()
    {
        super("小明",20,"男");
    }


    public void study() {
        System.out.println(super.name + " " + gender);//调用父类Person中的变量
        System.out.println(name + "我要学Java");//调用子类自己的变量
    }
}
```

# `instanceof`

用来判断某个对象是否是"对应类型 或 对应类型子类"的实例， 真就是true， 假就是false

```java
Person p = new Student("小明", 20, "男");
if (p instanceof Student) 
{  
    Student s = (Student) p;
    s.study();
}
```

Java 16过后， 在instanceof后面可以直接进行强制类型转换的使用

```java
Person p = new Student("小明", 20, "男");
if (p instanceof Student s) //这里直接把p传给Student变量s， 与上面的操作是一样的
{  
    s.study();
}
```

# 重写（Override）

继承解决了"子类自动拥有父类的成员"，但有时候子类不想要父类的某个方法「原样照搬」，想换成自己的逻辑。这时候就用**重写**——子类定义一个和父类**方法签名完全一样**的方法，把它替换掉。

简单说：**继承是"拿过来用"，重写是"拿过来改"**。

## 使用

```java
// Person 类
public class Person
{
    public String name;
    public void hello()
    {
        System.out.println("大家好，我是" + name);
    }
}

// Student 类
public class Student extends Person
{
    @Override           // 标注这是重写，建议加上
    public void hello() // 方法名、参数列表和父类一模一样
    {
        System.out.println("我是学生" + name);
    }
}
```

调用的时候，即使变量是父类类型，真正执行的也是子类重写后的版本：

```java
public class Main
{
    public static void main(String[] args)
    {
        Person p = new Student();   // p 是父类引用，指向子类对象
        p.hello();                  // 输出：我是学生...
    }
}
```

注意最后这行：`p` 的类型明明是 `Person`，但打印的是 `Student` 重写的内容。**运行时看的是对象的真实类型，不是变量的声明类型**，这就是多态。

## 重写成立的条件

不是随便写个同名方法就算重写，要满足：

1.  **方法签名完全一致** —— 方法名、参数列表（个数、类型、顺序）都要一模一样。

2.  **访问权限不能更严** —— 父类是 `public`，子类不能改成 `private`，但可以更宽。(严格程度详情见访问控制权限那一张)

3.  **返回类型兼容** —— 要么完全相同，要么是父类返回类型的子类型。

4.  **被final修饰的方法不能被重写**

5.  被private修饰的方法不能被重写， 但父子类是可以定义相同方法的

    `private` 方法属于"私有"，**只在当前类内部可见，子类根本看不见它**。而重写的前提是"子类能继承到父类的方法"——你都看不见，自然谈不上继承，更谈不上重写。

    所以子类写一个"和父类 private 方法同名"的方法，**不是重写，而是一个全新的方法**，两者井水不犯河水：

    ```java
    class Animal
    {
        private void eat()
        {
            System.out.println("父类吃");
        }
    
        public void show()
        {
            eat();   // 这里永远调父类自己的 eat
        }
    }
    
    class Dog extends Animal
    {
        public void eat()   // 不是重写！只是 Dog 自己的新方法
        {
            System.out.println("狗吃");
        }
    }
    ```

## 注意事项

### 静态方法不能被重写

`static` 方法属于类本身，不走动态绑定，所以没有"重写"这回事，只有"隐藏"（子类写同名 static 方法只是把父类的藏起来，调用时看变量类型）。

```java
// Person 类
public class Person
{
    public static void hello()
    {
        System.out.println("我是父类静态方法");
    }
}

// Student 类
public class Student extends Person
{
    public static void hello() // 方法名、参数列表和父类一模一样, 但不叫重写
    {
        System.out.println("我是子类静态方法");
    }
}

//Main
public class Main
{
    public static void main(String[] args)
    {
        Person p = new Student();
        p.hello();
        //这是就按照父类进行使用，不会重写，输出我是父类静态方法
        
        
        //反之如果把p定义成子类变量
        Student p = new Student("小明", 20, "男");
        p.hello();
        //输出我是子类静态方法
        
    }
}
```

### 加 `@Override` 帮你抓拼写错误

这个注解不加也能重写，但强烈建议加。因为一旦你方法名或参数写错了，编译器会直接报错；不加的话它会悄悄变成"一个全新的方法"，你以为重写了，其实没有，这种 bug 很难查。

### 想调用父类原来的方法，用 `super`

和变量一样，方法也能用 `super.` 指定调用父类的版本：

```java
public class Student extends Person
{
    @Override
    public void hello()
    {
        super.hello();              // 先执行父类的逻辑
        System.out.println("我还要写作业"); // 再补充子类自己的逻辑
    }
}
```

## 和重载的区别

-   **重写**：子类改父类，方法签名相同，发生在**继承关系里**，运行期决定。
-   **重载**：同一个类里，方法名相同、**参数不同**，和继承无关，编译期决定。
