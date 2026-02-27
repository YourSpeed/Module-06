export const principles = [
  {
    id: 'inheritance',
    label: 'Inheritance',
    color: '#3b82f6',
    colorVar: 'var(--accent-blue)',
    tagline: 'Child classes extend parent behavior',
    description:
      'Inheritance allows a class (subclass) to acquire the properties and methods of another class (superclass). It establishes an is-a relationship and promotes code reuse — write once, extend many times.',
    points: [
      'Child class uses the parent\'s attributes and methods',
      'Override parent methods to customize behavior',
      'Supports single and multiple inheritance in Python',
      'Use super() to call the parent class constructor or methods',
    ],
    code: `from abc import ABC

class Animal:
    def __init__(self, name: str):
        self.name = name

    def speak(self) -> str:
        return f"{self.name} makes a sound"

    def __repr__(self):
        return f"{type(self).__name__}('{self.name}')"


# Dog inherits everything from Animal
class Dog(Animal):
    def speak(self) -> str:          # override
        return f"{self.name} says Woof! 🐶"


class Cat(Animal):
    def speak(self) -> str:
        return f"{self.name} says Meow! 🐱"


# Multi-level inheritance
class GuideDog(Dog):
    def __init__(self, name: str, owner: str):
        super().__init__(name)       # call parent __init__
        self.owner = owner

    def speak(self) -> str:
        base = super().speak()
        return f"{base} (Guide dog for {self.owner})"


dog = Dog("Rex")
cat = Cat("Luna")
guide = GuideDog("Buddy", "Alice")

print(dog.speak())    # Rex says Woof! 🐶
print(cat.speak())    # Luna says Meow! 🐱
print(guide.speak())  # Buddy says Woof! 🐶 (Guide dog for Alice)
print(isinstance(guide, Dog))    # True
print(isinstance(guide, Animal)) # True`,
  },
  {
    id: 'abstraction',
    label: 'Abstraction',
    color: '#8b5cf6',
    colorVar: 'var(--accent-violet)',
    tagline: 'Hide complexity, expose essentials',
    description:
      'Abstraction hides internal implementation details and shows only the necessary interface. It lets you work with high-level concepts without worrying about low-level mechanics — separating what from how.',
    points: [
      'Use Abstract Base Classes (ABC) to define interfaces',
      'Abstract methods MUST be implemented by subclasses',
      'Cannot instantiate an abstract class directly',
      'Encourages consistent APIs across related classes',
    ],
    code: `from abc import ABC, abstractmethod
import math


class Shape(ABC):              # Abstract Base Class
    """Interface — defines what all shapes must do."""

    @abstractmethod
    def area(self) -> float:
        """Compute the area of the shape."""
        ...

    @abstractmethod
    def perimeter(self) -> float:
        """Compute the perimeter of the shape."""
        ...

    def describe(self) -> str:  # concrete shared method
        return (
            f"{type(self).__name__}: "
            f"area={self.area():.2f}, "
            f"perimeter={self.perimeter():.2f}"
        )


class Circle(Shape):
    def __init__(self, radius: float):
        self.radius = radius

    def area(self) -> float:
        return math.pi * self.radius ** 2

    def perimeter(self) -> float:
        return 2 * math.pi * self.radius


class Rectangle(Shape):
    def __init__(self, width: float, height: float):
        self.width = width
        self.height = height

    def area(self) -> float:
        return self.width * self.height

    def perimeter(self) -> float:
        return 2 * (self.width + self.height)


shapes: list[Shape] = [Circle(5), Rectangle(4, 6)]
for s in shapes:
    print(s.describe())
# Circle: area=78.54, perimeter=31.42
# Rectangle: area=24.00, perimeter=20.00`,
  },
  {
    id: 'polymorphism',
    label: 'Polymorphism',
    color: '#10b981',
    colorVar: 'var(--accent-emerald)',
    tagline: 'One interface, many forms',
    description:
      'Polymorphism (Greek: "many forms") lets different objects respond to the same method call in their own way. Python uses duck typing — if it has the method, it works — enabling flexible, extensible code.',
    points: [
      'Same method name, different behavior per class',
      'Works via method overriding and duck typing',
      'Enables writing generic functions that handle many types',
      'Operator overloading is a form of polymorphism',
    ],
    code: `# --- Method Polymorphism ---

class Bird:
    def sound(self) -> str: return "Tweet! 🐦"

class Cow:
    def sound(self) -> str: return "Moo! 🐄"

class Lion:
    def sound(self) -> str: return "Roar! 🦁"


def make_sound(animal) -> None:
    """Works with ANY object that has a .sound() method."""
    print(f"{type(animal).__name__}: {animal.sound()}")


for creature in [Bird(), Cow(), Lion()]:
    make_sound(creature)


# --- Operator Overloading (also polymorphism) ---

class Vector:
    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y

    def __add__(self, other: "Vector") -> "Vector":
        return Vector(self.x + other.x, self.y + other.y)

    def __mul__(self, scalar: float) -> "Vector":
        return Vector(self.x * scalar, self.y * scalar)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"


v1 = Vector(1, 2)
v2 = Vector(3, 4)
print(v1 + v2)    # Vector(4, 6)
print(v1 * 3)     # Vector(3, 6)


# --- Built-in Polymorphism ---
for item in ["hello", [1, 2, 3], (4, 5)]:
    print(len(item))   # len() works on all sequences`,
  },
  {
    id: 'encapsulation',
    label: 'Encapsulation',
    color: '#f59e0b',
    colorVar: 'var(--accent-amber)',
    tagline: 'Bundle data, control access',
    description:
      'Encapsulation bundles related data and methods into a single class unit, while restricting direct access to internal state. It protects object integrity by forcing interaction through a controlled interface.',
    points: [
      '_x = protected (convention: internal use only)',
      '__x = private (name-mangled by Python)',
      'Use @property for clean getter/setter syntax',
      'Prevents accidental mutation of internal state',
    ],
    code: `class BankAccount:
    """A bank account with protected balance."""

    def __init__(self, owner: str, balance: float = 0.0):
        self.owner = owner
        self.__balance = balance        # private
        self.__transactions: list = []  # private history

    # --- Read-only property ---
    @property
    def balance(self) -> float:
        return self.__balance

    # --- Controlled mutations ---
    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self.__balance += amount
        self.__transactions.append(f"+{amount:.2f}")

    def withdraw(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Amount must be positive")
        if amount > self.__balance:
            raise ValueError("Insufficient funds")
        self.__balance -= amount
        self.__transactions.append(f"-{amount:.2f}")

    def statement(self) -> str:
        history = ", ".join(self.__transactions) or "none"
        return (
            f"Account: {self.owner}\\n"
            f"Balance: ${self.__balance:.2f}\\n"
            f"Transactions: {history}"
        )


acc = BankAccount("Alice", 1000)
acc.deposit(500)
acc.withdraw(200)
print(acc.statement())
# Account: Alice
# Balance: $1300.00
# Transactions: +500.00, -200.00

# print(acc.__balance)  # ❌ AttributeError — truly private
print(acc.balance)       # ✅ $1300.00  — via property`,
  },
]
