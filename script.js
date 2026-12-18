
const lessons = [

  {
    id: "print",
    category: "Built-in Functions",
    name: "print()",
    tamilName: "வெளியிடுதல்",
    description: "Displays information on the screen.",
    tamilDescription: "திரையில் தகவல்களை வெளியிட பயன்படுகிறது.",
    syntax: "print(*objects, sep=' ', end='\\n')",
    parameters: [
      "objects: Values to display",
      "sep: Separator between values",
      "end: Character printed at the end"
    ],
    returns: "None",
    example: `name = "Santhosh"
age = 20

print(name)
print("Age:", age)`,
    output: `Santhosh
Age: 20`,
    realWorld: "Displaying messages, reports and program results.",
    mistakes: "Forgetting quotation marks around text.",
    tamilMistakes: "Text values-க்கு quotation marks போட மறப்பது.",
    exercise: "Print your name and age.",
    quiz: {
      question: "Which function displays output?",
      options: ["input()", "print()", "len()"],
      answer: "print()"
    }
  },

  {
    id: "input",
    category: "Built-in Functions",
    name: "input()",
    tamilName: "பயனரிடமிருந்து தகவல் பெறுதல்",
    description: "Reads information entered by the user.",
    tamilDescription: "பயனர் கொடுக்கும் தகவலைப் பெறுகிறது.",
    syntax: "input(prompt)",
    parameters: ["prompt: Optional message shown to the user"],
    returns: "String",
    example: `name = input("Enter your name: ")
print("Hello", name)`,
    output: `Enter your name: Santhosh
Hello Santhosh`,
    realWorld: "Collecting user details in applications.",
    mistakes: "Assuming input() automatically returns a number.",
    tamilMistakes: "input() எப்போதும் string-தான் return செய்யும்.",
    exercise: "Ask the user to enter their city.",
    quiz: {
      question: "What type does input() return?",
      options: ["Integer", "String", "Boolean"],
      answer: "String"
    }
  },

  {
    id: "len",
    category: "Built-in Functions",
    name: "len()",
    tamilName: "நீளத்தைக் கணக்கிடுதல்",
    description: "Returns the number of items in an object.",
    tamilDescription: "ஒரு object-ல் எத்தனை items இருக்கின்றன என்று கணக்கிடுகிறது.",
    syntax: "len(object)",
    parameters: ["object: String, list, tuple, dictionary, etc."],
    returns: "Integer",
    example: `name = "Python"
numbers = [10, 20, 30]

print(len(name))
print(len(numbers))`,
    output: `6
3`,
    realWorld: "Counting characters, records and collection items.",
    mistakes: "Using len() on an integer.",
    tamilMistakes: "Integer value-க்கு len() பயன்படுத்த முடியாது.",
    exercise: "Find the number of characters in your name.",
    quiz: {
      question: "What does len([1, 2, 3, 4]) return?",
      options: ["3", "4", "5"],
      answer: "4"
    }
  },

  {
    id: "type",
    category: "Built-in Functions",
    name: "type()",
    tamilName: "Data type கண்டறிதல்",
    description: "Returns the type of an object.",
    tamilDescription: "ஒரு value-ன் data type என்ன என்பதை காட்டுகிறது.",
    syntax: "type(object)",
    parameters: ["object: Any Python object"],
    returns: "Type object",
    example: `print(type(100))
print(type("Hello"))
print(type(10.5))`,
    output: `<class 'int'>
<class 'str'>
<class 'float'>`,
    realWorld: "Checking data types while debugging.",
    mistakes: "Confusing type() with isinstance().",
    tamilMistakes: "type() மற்றும் isinstance() இரண்டையும் ஒன்றாக நினைப்பது.",
    exercise: "Check the type of True.",
    quiz: {
      question: "What does type(10) identify?",
      options: ["str", "int", "float"],
      answer: "int"
    }
  },

  {
    id: "int",
    category: "Built-in Functions",
    name: "int()",
    tamilName: "Integer conversion",
    description: "Converts a compatible value into an integer.",
    tamilDescription: "மாற்றக்கூடிய value-ஐ integer ஆக மாற்றுகிறது.",
    syntax: "int(value, base=10)",
    parameters: [
      "value: Value to convert",
      "base: Number system base for string input"
    ],
    returns: "Integer",
    example: `age = int("20")
price = int(45.9)

print(age)
print(price)`,
    output: `20
45`,
    realWorld: "Converting numeric text into whole numbers.",
    mistakes: "Trying int('hello').",
    tamilMistakes: "எண்ணாக மாற்ற முடியாத text-ஐ int() மூலம் மாற்ற முடியாது.",
    exercise: "Convert the string '150' into an integer.",
    quiz: {
      question: "What does int('25') return?",
      options: ["'25'", "25", "25.0"],
      answer: "25"
    }
  },

  {
    id: "float",
    category: "Built-in Functions",
    name: "float()",
    tamilName: "Decimal conversion",
    description: "Converts a compatible value into a floating-point number.",
    tamilDescription: "ஒரு value-ஐ decimal number ஆக மாற்றுகிறது.",
    syntax: "float(value)",
    parameters: ["value: Numeric value or numeric string"],
    returns: "Float",
    example: `a = float("12.5")
b = float(10)

print(a)
print(b)`,
    output: `12.5
10.0`,
    realWorld: "Working with prices, measurements and decimal calculations.",
    mistakes: "Passing non-numeric text.",
    tamilMistakes: "எண்ணாக மாற்ற முடியாத text கொடுப்பது.",
    exercise: "Convert '99.75' into a float.",
    quiz: {
      question: "What does float('5') return?",
      options: ["5", "5.0", "'5'"],
      answer: "5.0"
    }
  },

  {
    id: "str",
    category: "Built-in Functions",
    name: "str()",
    tamilName: "String conversion",
    description: "Converts an object into its string representation.",
    tamilDescription: "ஒரு value-ஐ string ஆக மாற்றுகிறது.",
    syntax: "str(object)",
    parameters: ["object: Value to convert"],
    returns: "String",
    example: `age = 20
result = str(age)

print(result)
print(type(result))`,
    output: `20
<class 'str'>`,
    realWorld: "Preparing numbers and values for text display.",
    mistakes: "Expecting the converted string to remain numeric.",
    tamilMistakes: "String-ஆக மாற்றிய பிறகும் arithmetic செய்யலாம் என்று நினைப்பது.",
    exercise: "Convert the number 500 into a string.",
    quiz: {
      question: "What does str(100) return?",
      options: ["100", "'100'", "100.0"],
      answer: "'100'"
    }
  },

  {
    id: "bool",
    category: "Built-in Functions",
    name: "bool()",
    tamilName: "Boolean conversion",
    description: "Converts a value into True or False.",
    tamilDescription: "ஒரு value-ஐ True அல்லது False ஆக மாற்றுகிறது.",
    syntax: "bool(value)",
    parameters: ["value: Any Python object"],
    returns: "Boolean",
    example: `print(bool(1))
print(bool(0))
print(bool(""))`,
    output: `True
False
False`,
    realWorld: "Checking whether a value or collection is empty.",
    mistakes: "Assuming every non-empty-looking value is True.",
    tamilMistakes: "எல்லா values-மும் True என்று நினைப்பது.",
    exercise: "Check bool([]) and bool([1]).",
    quiz: {
      question: "What does bool(0) return?",
      options: ["True", "False", "0"],
      answer: "False"
    }
  },

  {
    id: "abs",
    category: "Built-in Functions",
    name: "abs()",
    tamilName: "Absolute value",
    description: "Returns the absolute value of a number.",
    tamilDescription: "ஒரு எண்ணின் absolute value-ஐ தருகிறது.",
    syntax: "abs(number)",
    parameters: ["number: Numeric value"],
    returns: "Non-negative numeric value",
    example: `print(abs(-15))
print(abs(8))
print(abs(-4.5))`,
    output: `15
8
4.5`,
    realWorld: "Calculating distance differences and numeric differences.",
    mistakes: "Thinking abs() always returns an integer.",
    tamilMistakes: "abs() எப்போதும் integer தரும் என்று நினைப்பது.",
    exercise: "Find the absolute value of -100.",
    quiz: {
      question: "What does abs(-9) return?",
      options: ["-9", "9", "0"],
      answer: "9"
    }
  },

  {
    id: "round",
    category: "Built-in Functions",
    name: "round()",
    tamilName: "Round off",
    description: "Rounds a number to a specified number of decimal places.",
    tamilDescription: "ஒரு எண்ணை குறிப்பிட்ட decimal இடங்களுக்கு round செய்கிறது.",
    syntax: "round(number, ndigits=None)",
    parameters: [
      "number: Number to round",
      "ndigits: Optional decimal places"
    ],
    returns: "Rounded number",
    example: `print(round(4.567))
print(round(4.567, 2))
print(round(10.25, 1))`,
    output: `5
4.57
10.2`,
    realWorld: "Displaying rounded measurements and calculated values.",
    mistakes: "Assuming all halfway values always round upward.",
    tamilMistakes: "Python rounding சில நேரங்களில் எதிர்பார்த்த மாதிரி இருக்காது.",
    exercise: "Round 12.3456 to two decimal places.",
    quiz: {
      question: "What does round(3.14159, 2) return?",
      options: ["3.14", "3.15", "3"],
      answer: "3.14"
    }
  }

];

const lessonsPart2 = [

  {
    id: "max",
    category: "Built-in Functions",
    name: "max()",
    tamilName: "அதிகபட்ச மதிப்பு",
    description: "Returns the largest item from an iterable or arguments.",
    tamilDescription: "கொடுக்கப்பட்ட values-ல் மிகப்பெரிய மதிப்பைத் தருகிறது.",
    syntax: "max(iterable) or max(a, b, ...)",
    parameters: ["iterable: Collection of values", "a, b, ...: Values to compare"],
    returns: "Largest item",
    example: `numbers = [10, 50, 20, 90, 30]

print(max(numbers))
print(max(15, 25, 5))`,
    output: `90
25`,
    realWorld: "Finding the highest score or maximum price.",
    mistakes: "Comparing incompatible data types.",
    tamilMistakes: "ஒப்பிட முடியாத data types-ஐ ஒன்றாகக் கொடுப்பது.",
    exercise: "Find the largest number in [12, 45, 78, 23].",
    quiz: {
      question: "What does max([2, 8, 5]) return?",
      options: ["2", "5", "8"],
      answer: "8"
    }
  },

  {
    id: "min",
    category: "Built-in Functions",
    name: "min()",
    tamilName: "குறைந்தபட்ச மதிப்பு",
    description: "Returns the smallest item.",
    tamilDescription: "கொடுக்கப்பட்ட values-ல் மிகச்சிறிய மதிப்பைத் தருகிறது.",
    syntax: "min(iterable) or min(a, b, ...)",
    parameters: ["iterable or multiple comparable values"],
    returns: "Smallest item",
    example: `prices = [100, 50, 250, 75]

print(min(prices))
print(min(10, 5, 20))`,
    output: `50
5`,
    realWorld: "Finding minimum prices and lowest scores.",
    mistakes: "Using values that cannot be compared.",
    tamilMistakes: "ஒப்பிட முடியாத values கொடுப்பது.",
    exercise: "Find the smallest number in [9, 4, 12, 2].",
    quiz: {
      question: "What does min([7, 3, 9]) return?",
      options: ["7", "3", "9"],
      answer: "3"
    }
  },

  {
    id: "sum",
    category: "Built-in Functions",
    name: "sum()",
    tamilName: "கூட்டுத்தொகை",
    description: "Adds all numeric items in an iterable.",
    tamilDescription: "ஒரு collection-ல் உள்ள எண்களைக் கூட்டுகிறது.",
    syntax: "sum(iterable, start=0)",
    parameters: ["iterable: Numeric values", "start: Initial value"],
    returns: "Numeric total",
    example: `marks = [80, 90, 75]

print(sum(marks))
print(sum(marks, 10))`,
    output: `245
255`,
    realWorld: "Calculating total sales, marks and expenses.",
    mistakes: "Passing strings instead of numbers.",
    tamilMistakes: "எண்களுக்குப் பதிலாக strings கொடுப்பது.",
    exercise: "Calculate the total of [100, 200, 300].",
    quiz: {
      question: "What does sum([1, 2, 3]) return?",
      options: ["5", "6", "7"],
      answer: "6"
    }
  },

  {
    id: "sorted",
    category: "Built-in Functions",
    name: "sorted()",
    tamilName: "வரிசைப்படுத்துதல்",
    description: "Returns a new sorted list from an iterable.",
    tamilDescription: "கொடுக்கப்பட்ட values-ஐ வரிசைப்படுத்தி புதிய list தருகிறது.",
    syntax: "sorted(iterable, key=None, reverse=False)",
    parameters: [
      "iterable: Collection to sort",
      "key: Optional sorting function",
      "reverse: True for descending order"
    ],
    returns: "New sorted list",
    example: `numbers = [40, 10, 30, 20]

print(sorted(numbers))
print(sorted(numbers, reverse=True))`,
    output: `[10, 20, 30, 40]
[40, 30, 20, 10]`,
    realWorld: "Sorting customer names, prices and marks.",
    mistakes: "Thinking sorted() changes the original list.",
    tamilMistakes: "sorted() original list-ஐ மாற்றாது; புதிய list தரும்.",
    exercise: "Sort [5, 2, 8, 1] in descending order.",
    quiz: {
      question: "Does sorted() return a new list?",
      options: ["Yes", "No", "Only sometimes"],
      answer: "Yes"
    }
  },

  {
    id: "reversed",
    category: "Built-in Functions",
    name: "reversed()",
    tamilName: "தலைகீழ் வரிசை",
    description: "Returns a reverse iterator for a reversible sequence.",
    tamilDescription: "ஒரு sequence-ஐ தலைகீழாகப் படிக்க iterator தருகிறது.",
    syntax: "reversed(sequence)",
    parameters: ["sequence: Reversible object"],
    returns: "Reverse iterator",
    example: `numbers = [10, 20, 30]

print(list(reversed(numbers)))`,
    output: `[30, 20, 10]`,
    realWorld: "Reading records in reverse order.",
    mistakes: "Expecting reversed() to return a list directly.",
    tamilMistakes: "reversed() நேரடியாக list தராது; iterator தரும்.",
    exercise: "Reverse the string 'PYTHON' using reversed().",
    quiz: {
      question: "What does reversed() return?",
      options: ["List", "Iterator", "Integer"],
      answer: "Iterator"
    }
  },

  {
    id: "enumerate",
    category: "Built-in Functions",
    name: "enumerate()",
    tamilName: "Index உடன் iteration",
    description: "Provides an index and value while looping.",
    tamilDescription: "Loop செய்யும்போது index மற்றும் value இரண்டையும் தருகிறது.",
    syntax: "enumerate(iterable, start=0)",
    parameters: ["iterable: Collection", "start: Starting index"],
    returns: "Enumerate iterator",
    example: `names = ["Arun", "Bala", "Kumar"]

for index, name in enumerate(names):
    print(index, name)`,
    output: `0 Arun
1 Bala
2 Kumar`,
    realWorld: "Displaying numbered records and lists.",
    mistakes: "Expecting index to start at 1 automatically.",
    tamilMistakes: "Default index 0-ல் தொடங்கும்.",
    exercise: "Use enumerate() with start=1.",
    quiz: {
      question: "What is the default starting index?",
      options: ["0", "1", "-1"],
      answer: "0"
    }
  },

  {
    id: "zip",
    category: "Built-in Functions",
    name: "zip()",
    tamilName: "பல collections இணைத்தல்",
    description: "Combines corresponding items from multiple iterables.",
    tamilDescription: "பல collections-ல் உள்ள தொடர்புடைய values-ஐ இணைக்கிறது.",
    syntax: "zip(*iterables, strict=False)",
    parameters: ["iterables: Two or more iterable objects"],
    returns: "Zip iterator",
    example: `names = ["Arun", "Bala"]
marks = [80, 90]

print(list(zip(names, marks)))`,
    output: `[('Arun', 80), ('Bala', 90)]`,
    realWorld: "Combining names with marks or products with prices.",
    mistakes: "Forgetting that normal zip() stops at the shortest iterable.",
    tamilMistakes: "குறைந்த length உள்ள collection முடிந்ததும் zip() நிற்கும்.",
    exercise: "Combine two lists of cities and temperatures.",
    quiz: {
      question: "What does zip() return?",
      options: ["Dictionary", "Iterator", "Integer"],
      answer: "Iterator"
    }
  },

  {
    id: "map",
    category: "Built-in Functions",
    name: "map()",
    tamilName: "ஒவ்வொரு item-க்கும் function பயன்படுத்துதல்",
    description: "Applies a function to every item in an iterable.",
    tamilDescription: "ஒவ்வொரு item-க்கும் ஒரு function-ஐப் பயன்படுத்துகிறது.",
    syntax: "map(function, iterable, ...)",
    parameters: ["function: Function to apply", "iterable: Input collection"],
    returns: "Map iterator",
    example: `numbers = [1, 2, 3, 4]

result = map(lambda x: x * 2, numbers)

print(list(result))`,
    output: `[2, 4, 6, 8]`,
    realWorld: "Transforming values in data processing.",
    mistakes: "Forgetting to convert the iterator when displaying all results.",
    tamilMistakes: "முழு output பார்க்க list() பயன்படுத்தலாம்.",
    exercise: "Use map() to add 10 to every number.",
    quiz: {
      question: "Which function applies an operation to every item?",
      options: ["map()", "min()", "type()"],
      answer: "map()"
    }
  },

  {
    id: "filter",
    category: "Built-in Functions",
    name: "filter()",
    tamilName: "நிபந்தனைப்படி தேர்வு செய்தல்",
    description: "Keeps items for which a function returns True.",
    tamilDescription: "கொடுக்கப்பட்ட condition True ஆகும் items-ஐ மட்டும் தேர்வு செய்கிறது.",
    syntax: "filter(function, iterable)",
    parameters: ["function: Condition function", "iterable: Input collection"],
    returns: "Filter iterator",
    example: `numbers = [1, 2, 3, 4, 5, 6]

result = filter(lambda x: x % 2 == 0, numbers)

print(list(result))`,
    output: `[2, 4, 6]`,
    realWorld: "Selecting eligible records from data.",
    mistakes: "Returning values instead of True or False from the condition.",
    tamilMistakes: "Condition function சரியான Boolean result தர வேண்டும்.",
    exercise: "Filter numbers greater than 10.",
    quiz: {
      question: "What does filter() select?",
      options: ["All items", "Items satisfying a condition", "Only strings"],
      answer: "Items satisfying a condition"
    }
  },

  {
    id: "any",
    category: "Built-in Functions",
    name: "any()",
    tamilName: "ஏதாவது ஒன்று True-ஆ?",
    description: "Returns True if at least one item is truthy.",
    tamilDescription: "குறைந்தது ஒரு item True என்றாலும் True தருகிறது.",
    syntax: "any(iterable)",
    parameters: ["iterable: Collection of values"],
    returns: "Boolean",
    example: `values = [False, False, True]

print(any(values))
print(any([0, 0, 0]))`,
    output: `True
False`,
    realWorld: "Checking whether at least one condition is satisfied.",
    mistakes: "Thinking any() requires every item to be True.",
    tamilMistakes: "any() ஒரு item True இருந்தாலே True தரும்.",
    exercise: "Check any([0, '', 5]).",
    quiz: {
      question: "When does any() return True?",
      options: ["When all items are False", "When at least one item is truthy", "Only when list is empty"],
      answer: "When at least one item is truthy"
    }
  }

];

const lessonsPart3 = [

  {
    id: "all",
    category: "Built-in Functions",
    name: "all()",
    tamilName: "அனைத்தும் True-ஆ?",
    description: "Returns True if all items in an iterable are truthy.",
    tamilDescription: "அனைத்து items-ம் True என்றால் True தருகிறது.",
    syntax: "all(iterable)",
    parameters: ["iterable: Collection of values"],
    returns: "Boolean",
    example: `values = [True, True, True]
numbers = [1, 2, 0]

print(all(values))
print(all(numbers))`,
    output: `True
False`,
    realWorld: "Checking whether all validation conditions pass.",
    mistakes: "Thinking all() returns True when only one item is True.",
    tamilMistakes: "ஒரு item மட்டும் True இருந்தால் all() True தராது.",
    exercise: "Check all([5, 10, 15]).",
    quiz: {
      question: "When does all() return True?",
      options: ["At least one item is True", "All items are truthy", "All items are strings"],
      answer: "All items are truthy"
    }
  },

  {
    id: "isinstance",
    category: "Built-in Functions",
    name: "isinstance()",
    tamilName: "Data type சரிபார்த்தல்",
    description: "Checks whether an object belongs to a specified type or class.",
    tamilDescription: "ஒரு value குறிப்பிட்ட data type-ஐ சேர்ந்ததா என்று சரிபார்க்கிறது.",
    syntax: "isinstance(object, classinfo)",
    parameters: ["object: Value to check", "classinfo: Type or tuple of types"],
    returns: "Boolean",
    example: `age = 20

print(isinstance(age, int))
print(isinstance(age, str))
print(isinstance(age, (int, float)))`,
    output: `True
False
True`,
    realWorld: "Validating input types before processing data.",
    mistakes: "Passing an invalid second argument.",
    tamilMistakes: "இரண்டாவது argument சரியான type அல்லது types tuple ஆக இருக்க வேண்டும்.",
    exercise: "Check whether 10.5 is an int or float.",
    quiz: {
      question: "What does isinstance(10, int) return?",
      options: ["True", "False", "int"],
      answer: "True"
    }
  },

  {
    id: "issubclass",
    category: "Built-in Functions",
    name: "issubclass()",
    tamilName: "Inheritance சரிபார்த்தல்",
    description: "Checks whether a class is a subclass of another class.",
    tamilDescription: "ஒரு class மற்றொரு class-ன் subclass-ஆ என்று சரிபார்க்கிறது.",
    syntax: "issubclass(class, classinfo)",
    parameters: ["class: Class to check", "classinfo: Parent class or tuple of classes"],
    returns: "Boolean",
    example: `class Animal:
    pass

class Dog(Animal):
    pass

print(issubclass(Dog, Animal))
print(issubclass(Animal, Dog))`,
    output: `True
False`,
    realWorld: "Checking class relationships in object-oriented programs.",
    mistakes: "Passing an object instance instead of a class.",
    tamilMistakes: "Object-ஐ கொடுக்காமல் class-ஐ கொடுக்க வேண்டும்.",
    exercise: "Create a Vehicle class and a Car subclass.",
    quiz: {
      question: "What does issubclass(Dog, Animal) check?",
      options: ["Object equality", "Inheritance relationship", "String length"],
      answer: "Inheritance relationship"
    }
  },

  {
    id: "callable",
    category: "Built-in Functions",
    name: "callable()",
    tamilName: "Function போல அழைக்க முடியுமா?",
    description: "Checks whether an object appears callable.",
    tamilDescription: "ஒரு object-ஐ function போல call செய்ய முடியுமா என்று பார்க்கிறது.",
    syntax: "callable(object)",
    parameters: ["object: Any Python object"],
    returns: "Boolean",
    example: `def greet():
    print("Hello")

print(callable(greet))
print(callable(100))`,
    output: `True
False`,
    realWorld: "Checking callbacks and dynamically supplied operations.",
    mistakes: "Assuming every callable will run successfully with any arguments.",
    tamilMistakes: "callable() True என்றால் எந்த arguments கொடுத்தாலும் வேலை செய்யும் என்று அர்த்தமில்லை.",
    exercise: "Check callable(len) and callable('hello').",
    quiz: {
      question: "Is len callable?",
      options: ["Yes", "No", "Only sometimes"],
      answer: "Yes"
    }
  },

  {
    id: "ord",
    category: "Built-in Functions",
    name: "ord()",
    tamilName: "Character Unicode value",
    description: "Returns the Unicode code point of a single character.",
    tamilDescription: "ஒரு character-ன் Unicode எண்ணைத் தருகிறது.",
    syntax: "ord(character)",
    parameters: ["character: A string containing exactly one character"],
    returns: "Integer",
    example: `print(ord('A'))
print(ord('a'))
print(ord('0'))`,
    output: `65
97
48`,
    realWorld: "Working with Unicode text and character encoding.",
    mistakes: "Passing a string containing multiple characters.",
    tamilMistakes: "ஒரு character மட்டும் கொடுக்க வேண்டும்.",
    exercise: "Find the Unicode value of 'Z'.",
    quiz: {
      question: "What does ord('A') return?",
      options: ["65", "97", "A"],
      answer: "65"
    }
  },

  {
    id: "chr",
    category: "Built-in Functions",
    name: "chr()",
    tamilName: "Unicode value-லிருந்து character",
    description: "Returns the character represented by a Unicode code point.",
    tamilDescription: "Unicode எண்ணிலிருந்து அதற்கான character-ஐத் தருகிறது.",
    syntax: "chr(integer)",
    parameters: ["integer: Valid Unicode code point"],
    returns: "String",
    example: `print(chr(65))
print(chr(97))
print(chr(48))`,
    output: `A
a
0`,
    realWorld: "Converting Unicode values into readable characters.",
    mistakes: "Providing a number outside the valid Unicode range.",
    tamilMistakes: "செல்லுபடியாகாத Unicode எண்ணைக் கொடுப்பது.",
    exercise: "Convert 66 into a character.",
    quiz: {
      question: "What does chr(65) return?",
      options: ["A", "a", "65"],
      answer: "A"
    }
  },

  {
    id: "bin",
    category: "Built-in Functions",
    name: "bin()",
    tamilName: "Binary conversion",
    description: "Converts an integer into a binary string.",
    tamilDescription: "Integer எண்ணை binary string-ஆக மாற்றுகிறது.",
    syntax: "bin(integer)",
    parameters: ["integer: An integer"],
    returns: "Binary string with 0b prefix",
    example: `print(bin(10))
print(bin(5))
print(bin(0))`,
    output: `0b1010
0b101
0b0`,
    realWorld: "Learning binary representation and bitwise operations.",
    mistakes: "Expecting an integer instead of a string.",
    tamilMistakes: "bin() string-ஐ return செய்கிறது.",
    exercise: "Convert 15 into binary.",
    quiz: {
      question: "What does bin(5) return?",
      options: ["0b101", "0b110", "5"],
      answer: "0b101"
    }
  },

  {
    id: "oct",
    category: "Built-in Functions",
    name: "oct()",
    tamilName: "Octal conversion",
    description: "Converts an integer into an octal string.",
    tamilDescription: "Integer எண்ணை octal string-ஆக மாற்றுகிறது.",
    syntax: "oct(integer)",
    parameters: ["integer: An integer"],
    returns: "Octal string with 0o prefix",
    example: `print(oct(8))
print(oct(10))
print(oct(16))`,
    output: `0o10
0o12
0o20`,
    realWorld: "Working with octal number representations.",
    mistakes: "Confusing octal with decimal numbers.",
    tamilMistakes: "Octal என்பது decimal அல்ல; base 8 number system.",
    exercise: "Convert 64 into octal.",
    quiz: {
      question: "What does oct(8) return?",
      options: ["0o8", "0o10", "0o16"],
      answer: "0o10"
    }
  },

  {
    id: "hex",
    category: "Built-in Functions",
    name: "hex()",
    tamilName: "Hexadecimal conversion",
    description: "Converts an integer into a hexadecimal string.",
    tamilDescription: "Integer எண்ணை hexadecimal string-ஆக மாற்றுகிறது.",
    syntax: "hex(integer)",
    parameters: ["integer: An integer"],
    returns: "Hexadecimal string with 0x prefix",
    example: `print(hex(10))
print(hex(15))
print(hex(255))`,
    output: `0xa
0xf
0xff`,
    realWorld: "Working with hexadecimal values, colors and memory representations.",
    mistakes: "Confusing hexadecimal digits with decimal digits.",
    tamilMistakes: "Hexadecimal-ல் A முதல் F வரை எழுத்துகளும் பயன்படுத்தப்படும்.",
    exercise: "Convert 16 into hexadecimal.",
    quiz: {
      question: "What does hex(255) return?",
      options: ["0xff", "0x255", "0xf0"],
      answer: "0xff"
    }
  },

  {
    id: "pow",
    category: "Built-in Functions",
    name: "pow()",
    tamilName: "Power கணக்கிடுதல்",
    description: "Raises a number to a specified power.",
    tamilDescription: "ஒரு எண்ணை மற்றொரு எண்ணின் power-க்கு உயர்த்துகிறது.",
    syntax: "pow(base, exp, mod=None)",
    parameters: [
      "base: Base number",
      "exp: Exponent",
      "mod: Optional modulus"
    ],
    returns: "Numeric result",
    example: `print(pow(2, 3))
print(pow(5, 2))
print(pow(2, 3, 3))`,
    output: `8
25
2`,
    realWorld: "Mathematical calculations and modular arithmetic.",
    mistakes: "Confusing the exponent and modulus arguments.",
    tamilMistakes: "மூன்றாவது argument கொடுத்தால் modular power கணக்கிடப்படும்.",
    exercise: "Calculate 3 raised to the power of 4.",
    quiz: {
      question: "What does pow(2, 4) return?",
      options: ["6", "8", "16"],
      answer: "16"
    }
  }

];

const lessonsPart4 = [

  {
    id: "iter",
    category: "Built-in Functions",
    name: "iter()",
    tamilName: "Iterator உருவாக்குதல்",
    description: "Returns an iterator from an iterable object.",
    tamilDescription: "ஒரு iterable-லிருந்து iterator உருவாக்குகிறது.",
    syntax: "iter(object)",
    parameters: ["object: Iterable object"],
    returns: "Iterator",
    example: `numbers = [10, 20, 30]

result = iter(numbers)

print(next(result))
print(next(result))`,
    output: `10
20`,
    realWorld: "Reading items one at a time from a collection.",
    mistakes: "Calling iter() on a non-iterable object.",
    tamilMistakes: "Iterable அல்லாத object-க்கு iter() பயன்படுத்துவது.",
    exercise: "Create an iterator from a tuple.",
    quiz: {
      question: "What does iter() return?",
      options: ["List", "Iterator", "Integer"],
      answer: "Iterator"
    }
  },

  {
    id: "next",
    category: "Built-in Functions",
    name: "next()",
    tamilName: "அடுத்த item பெறுதல்",
    description: "Retrieves the next item from an iterator.",
    tamilDescription: "Iterator-ல் இருந்து அடுத்த item-ஐப் பெறுகிறது.",
    syntax: "next(iterator, default)",
    parameters: [
      "iterator: Iterator object",
      "default: Optional value if exhausted"
    ],
    returns: "Next item or default value",
    example: `numbers = iter([10, 20, 30])

print(next(numbers))
print(next(numbers))
print(next(numbers))`,
    output: `10
20
30`,
    realWorld: "Processing data one record at a time.",
    mistakes: "Calling next() after an iterator is exhausted without a default.",
    tamilMistakes: "Items முடிந்த பிறகும் default இல்லாமல் next() அழைத்தால் StopIteration ஏற்படும்.",
    exercise: "Create an iterator and retrieve its first item.",
    quiz: {
      question: "Which exception can next() raise when no items remain?",
      options: ["ValueError", "StopIteration", "TypeError"],
      answer: "StopIteration"
    }
  },

  {
    id: "format",
    category: "Built-in Functions",
    name: "format()",
    tamilName: "Value formatting",
    description: "Formats a value using a format specification.",
    tamilDescription: "ஒரு value-ஐ குறிப்பிட்ட format-ல் மாற்றுகிறது.",
    syntax: "format(value, format_spec='')",
    parameters: [
      "value: Value to format",
      "format_spec: Formatting instructions"
    ],
    returns: "Formatted string",
    example: `price = 125.678

print(format(price, ".2f"))
print(format(1000, "04d"))`,
    output: `125.68
1000`,
    realWorld: "Formatting prices, numbers and reports.",
    mistakes: "Using an invalid format specification.",
    tamilMistakes: "Format specification சரியாக இருக்க வேண்டும்.",
    exercise: "Format 45.678 to two decimal places.",
    quiz: {
      question: "What does format(12.345, '.1f') return?",
      options: ["12.3", "12.34", "12"],
      answer: "12.3"
    }
  },

  {
    id: "repr",
    category: "Built-in Functions",
    name: "repr()",
    tamilName: "Developer representation",
    description: "Returns a printable representation of an object, often useful for debugging.",
    tamilDescription: "Debugging-க்கு உதவும் வகையில் object-ன் representation தருகிறது.",
    syntax: "repr(object)",
    parameters: ["object: Any Python object"],
    returns: "String",
    example: `text = "Hello"

print(str(text))
print(repr(text))`,
    output: `Hello
'Hello'`,
    realWorld: "Debugging values and inspecting objects.",
    mistakes: "Assuming repr() and str() always produce identical output.",
    tamilMistakes: "str() மற்றும் repr() எப்போதும் ஒரே output தராது.",
    exercise: "Compare str() and repr() for a string containing a newline.",
    quiz: {
      question: "Which is especially useful for debugging representations?",
      options: ["repr()", "len()", "sum()"],
      answer: "repr()"
    }
  },

  {
    id: "ascii",
    category: "Built-in Functions",
    name: "ascii()",
    tamilName: "ASCII representation",
    description: "Returns a representation that escapes non-ASCII characters.",
    tamilDescription: "ASCII அல்லாத characters-ஐ escape செய்து representation தருகிறது.",
    syntax: "ascii(object)",
    parameters: ["object: Any Python object"],
    returns: "String",
    example: `word = "café"

print(ascii(word))`,
    output: `'caf\\xe9'`,
    realWorld: "Inspecting text containing non-ASCII characters.",
    mistakes: "Thinking ascii() removes characters completely.",
    tamilMistakes: "ascii() characters-ஐ நீக்காது; escape representation காட்டும்.",
    exercise: "Try ascii() with a string containing a Tamil character.",
    quiz: {
      question: "What does ascii() do with non-ASCII characters?",
      options: ["Deletes them", "Escapes them", "Converts them to integers"],
      answer: "Escapes them"
    }
  },

  {
    id: "hash",
    category: "Built-in Functions",
    name: "hash()",
    tamilName: "Hash value",
    description: "Returns the hash value of a hashable object.",
    tamilDescription: "Hash செய்யக்கூடிய object-க்கு hash value தருகிறது.",
    syntax: "hash(object)",
    parameters: ["object: Hashable object"],
    returns: "Integer hash value",
    example: `print(hash(100))
print(hash("Python"))`,
    output: `Hash values are integers.
String hash values can vary between processes.`,
    realWorld: "Used internally by dictionaries and sets.",
    mistakes: "Assuming every object is hashable or every hash value is permanent.",
    tamilMistakes: "List போன்ற mutable objects பொதுவாக hashable அல்ல.",
    exercise: "Try hash() with an integer and a list.",
    quiz: {
      question: "Can a normal list be used with hash()?",
      options: ["Yes", "No", "Only if empty"],
      answer: "No"
    }
  },

  {
    id: "id",
    category: "Built-in Functions",
    name: "id()",
    tamilName: "Object identity",
    description: "Returns an integer representing an object's identity during its lifetime.",
    tamilDescription: "ஒரு object-ன் identity-ஐ குறிக்கும் integer தருகிறது.",
    syntax: "id(object)",
    parameters: ["object: Any Python object"],
    returns: "Integer",
    example: `a = [10, 20]
b = a
c = [10, 20]

print(id(a) == id(b))
print(id(a) == id(c))`,
    output: `True
False`,
    realWorld: "Understanding object identity and references.",
    mistakes: "Assuming id() is a permanent database identifier.",
    tamilMistakes: "id() value நிரந்தரமான identifier அல்ல.",
    exercise: "Compare the identity of two variables referencing the same list.",
    quiz: {
      question: "What does id() identify?",
      options: ["Object identity", "List length", "Data type"],
      answer: "Object identity"
    }
  },

  {
    id: "vars",
    category: "Built-in Functions",
    name: "vars()",
    tamilName: "Object attributes",
    description: "Returns the __dict__ attribute of an object when available.",
    tamilDescription: "ஒரு object-ன் __dict__ attributes-ஐ காட்டுகிறது.",
    syntax: "vars(object)",
    parameters: ["object: Optional object"],
    returns: "Dictionary",
    example: `class Student:
    def __init__(self, name):
        self.name = name

student = Student("Arun")

print(vars(student))`,
    output: `{'name': 'Arun'}`,
    realWorld: "Inspecting object attributes during debugging.",
    mistakes: "Assuming vars() works with every object.",
    tamilMistakes: "எல்லா objects-க்கும் __dict__ இருக்க வேண்டிய அவசியமில்லை.",
    exercise: "Create an object with two attributes and inspect vars().",
    quiz: {
      question: "What does vars(student) commonly return?",
      options: ["Dictionary of attributes", "Integer", "Boolean"],
      answer: "Dictionary of attributes"
    }
  },

  {
    id: "dir",
    category: "Built-in Functions",
    name: "dir()",
    tamilName: "Available attributes",
    description: "Returns a list of names in an object's accessible scope or attributes.",
    tamilDescription: "ஒரு object-ல் கிடைக்கும் attributes மற்றும் methods பெயர்களைக் காட்டுகிறது.",
    syntax: "dir(object)",
    parameters: ["object: Optional object"],
    returns: "List of strings",
    example: `name = "Python"

print("upper" in dir(name))
print("lower" in dir(name))`,
    output: `True
True`,
    realWorld: "Exploring available methods and attributes.",
    mistakes: "Assuming dir() only returns user-created methods.",
    tamilMistakes: "Built-in attributes மற்றும் methods-களையும் dir() காட்டும்.",
    exercise: "Use dir() with a list.",
    quiz: {
      question: "What does dir() return?",
      options: ["List of names", "Single string", "Integer"],
      answer: "List of names"
    }
  },

  {
    id: "help",
    category: "Built-in Functions",
    name: "help()",
    tamilName: "Python documentation உதவி",
    description: "Displays help information about Python objects and topics.",
    tamilDescription: "Python object அல்லது topic பற்றிய documentation உதவியைத் தருகிறது.",
    syntax: "help(object)",
    parameters: ["object: Optional object or topic"],
    returns: "Usually None; displays help information",
    example: `help(str)
help(len)`,
    output: `Displays documentation about str and len.`,
    realWorld: "Learning functions and exploring Python documentation.",
    mistakes: "Expecting help() to return documentation as a normal string.",
    tamilMistakes: "help() பொதுவாக help தகவலை display செய்கிறது.",
    exercise: "Try help(list) in the Python interpreter.",
    quiz: {
      question: "Which function displays Python help documentation?",
      options: ["help()", "hash()", "id()"],
      answer: "help()"
    }
  }

];

const lessonsPart5 = [

  {
    id: "list",
    category: "Built-in Functions",
    name: "list()",
    tamilName: "List உருவாக்குதல்",
    description: "Creates a list or converts an iterable into a list.",
    tamilDescription: "ஒரு list உருவாக்குகிறது அல்லது iterable-ஐ list-ஆக மாற்றுகிறது.",
    syntax: "list(iterable)",
    parameters: ["iterable: Optional iterable object"],
    returns: "List",
    example: `numbers = list((10, 20, 30))
empty = list()

print(numbers)
print(empty)`,
    output: `[10, 20, 30]
[]`,
    realWorld: "Storing collections of records.",
    mistakes: "Passing a non-iterable value.",
    tamilMistakes: "Iterable அல்லாத value கொடுப்பது.",
    exercise: "Convert a tuple into a list.",
    quiz: {
      question: "What does list() create?",
      options: ["Tuple", "List", "Set"],
      answer: "List"
    }
  },

  {
    id: "tuple",
    category: "Built-in Functions",
    name: "tuple()",
    tamilName: "Tuple உருவாக்குதல்",
    description: "Creates a tuple from an iterable.",
    tamilDescription: "Iterable-லிருந்து tuple உருவாக்குகிறது.",
    syntax: "tuple(iterable)",
    parameters: ["iterable: Optional iterable object"],
    returns: "Tuple",
    example: `values = tuple([10, 20, 30])

print(values)
print(type(values))`,
    output: `(10, 20, 30)
<class 'tuple'>`,
    realWorld: "Storing fixed collections of values.",
    mistakes: "Expecting a tuple to be mutable.",
    tamilMistakes: "Tuple உருவாக்கிய பிறகு அதன் items-ஐ மாற்ற முடியாது.",
    exercise: "Convert a list into a tuple.",
    quiz: {
      question: "Is a tuple mutable?",
      options: ["Yes", "No", "Always"],
      answer: "No"
    }
  },

  {
    id: "set",
    category: "Built-in Functions",
    name: "set()",
    tamilName: "Set உருவாக்குதல்",
    description: "Creates a set containing unique elements.",
    tamilDescription: "Duplicate இல்லாத unique elements கொண்ட set உருவாக்குகிறது.",
    syntax: "set(iterable)",
    parameters: ["iterable: Optional iterable object"],
    returns: "Set",
    example: `numbers = set([1, 2, 2, 3, 3])

print(numbers)`,
    output: `{1, 2, 3}`,
    realWorld: "Removing duplicates and performing set operations.",
    mistakes: "Expecting set items to remain in insertion order.",
    tamilMistakes: "Set ஒரு ordered sequence அல்ல.",
    exercise: "Create a set from [5, 5, 10, 15].",
    quiz: {
      question: "What happens to duplicate values in a set?",
      options: ["They remain", "They are removed", "They become zero"],
      answer: "They are removed"
    }
  },

  {
    id: "dict",
    category: "Built-in Functions",
    name: "dict()",
    tamilName: "Dictionary உருவாக்குதல்",
    description: "Creates a dictionary from mappings or key-value pairs.",
    tamilDescription: "Key-value pairs கொண்ட dictionary உருவாக்குகிறது.",
    syntax: "dict(mapping or iterable, **kwargs)",
    parameters: [
      "mapping: Existing mapping",
      "iterable: Key-value pairs",
      "kwargs: Additional named values"
    ],
    returns: "Dictionary",
    example: `student = dict(name="Arun", age=20)

print(student)`,
    output: `{'name': 'Arun', 'age': 20}`,
    realWorld: "Storing structured records such as customer details.",
    mistakes: "Using duplicate keys and expecting both values to remain.",
    tamilMistakes: "ஒரே key மீண்டும் வந்தால் பழைய value மாற்றப்படும்.",
    exercise: "Create a dictionary with name and city.",
    quiz: {
      question: "Which structure stores key-value pairs?",
      options: ["List", "Dictionary", "Tuple"],
      answer: "Dictionary"
    }
  },

  {
    id: "frozenset",
    category: "Built-in Functions",
    name: "frozenset()",
    tamilName: "Immutable Set",
    description: "Creates an immutable set.",
    tamilDescription: "மாற்ற முடியாத set உருவாக்குகிறது.",
    syntax: "frozenset(iterable)",
    parameters: ["iterable: Optional iterable object"],
    returns: "Frozenset",
    example: `values = frozenset([1, 2, 2, 3])

print(values)
print(type(values))`,
    output: `frozenset({1, 2, 3})
<class 'frozenset'>`,
    realWorld: "Using fixed sets as dictionary keys or set members.",
    mistakes: "Trying to add or remove elements after creation.",
    tamilMistakes: "frozenset-ல் add() அல்லது remove() பயன்படுத்த முடியாது.",
    exercise: "Create a frozenset from a list.",
    quiz: {
      question: "Can a frozenset be modified?",
      options: ["Yes", "No", "Only once"],
      answer: "No"
    }
  },

  {
    id: "bytes",
    category: "Built-in Functions",
    name: "bytes()",
    tamilName: "Bytes உருவாக்குதல்",
    description: "Creates an immutable sequence of bytes.",
    tamilDescription: "மாற்ற முடியாத bytes sequence உருவாக்குகிறது.",
    syntax: "bytes(source, encoding, errors)",
    parameters: [
      "source: Integer, iterable or bytes-like object",
      "encoding: Required when source is a string",
      "errors: Optional encoding error handling"
    ],
    returns: "Bytes object",
    example: `data = bytes([65, 66, 67])

print(data)
print(data.decode())`,
    output: `b'ABC'
ABC`,
    realWorld: "Working with binary files and network data.",
    mistakes: "Passing a string without specifying an encoding.",
    tamilMistakes: "String கொடுத்தால் encoding குறிப்பிட வேண்டும்.",
    exercise: "Convert [72, 73] into bytes.",
    quiz: {
      question: "Are bytes mutable?",
      options: ["Yes", "No", "Sometimes"],
      answer: "No"
    }
  },

  {
    id: "bytearray",
    category: "Built-in Functions",
    name: "bytearray()",
    tamilName: "Mutable Bytes",
    description: "Creates a mutable sequence of bytes.",
    tamilDescription: "மாற்றக்கூடிய bytes sequence உருவாக்குகிறது.",
    syntax: "bytearray(source, encoding, errors)",
    parameters: [
      "source: Integer, iterable or bytes-like object",
      "encoding: Used with string input",
      "errors: Optional error handling"
    ],
    returns: "Bytearray object",
    example: `data = bytearray([65, 66, 67])

data[0] = 90

print(data)
print(data.decode())`,
    output: `bytearray(b'ZBC')
ZBC`,
    realWorld: "Editing binary data in memory.",
    mistakes: "Using values outside the byte range 0 to 255.",
    tamilMistakes: "ஒவ்வொரு byte value-ம் 0 முதல் 255 வரை இருக்க வேண்டும்.",
    exercise: "Change the second byte in a bytearray.",
    quiz: {
      question: "Is bytearray mutable?",
      options: ["Yes", "No", "Never"],
      answer: "Yes"
    }
  },

  {
    id: "memoryview",
    category: "Built-in Functions",
    name: "memoryview()",
    tamilName: "Memory View",
    description: "Creates a memory view of a bytes-like object without copying its data.",
    tamilDescription: "Data-ஐ copy செய்யாமல் bytes-like object-ஐ memory view மூலம் அணுகுகிறது.",
    syntax: "memoryview(object)",
    parameters: ["object: Bytes-like object"],
    returns: "Memoryview object",
    example: `data = bytearray(b"Python")

view = memoryview(data)

print(view[0])
print(view[1:4].tobytes())`,
    output: `80
b'y th'`,
    realWorld: "Efficiently accessing binary data.",
    mistakes: "Passing an object that does not support the buffer protocol.",
    tamilMistakes: "Buffer protocol support இல்லாத object கொடுக்கக் கூடாது.",
    exercise: "Create a memoryview from bytes.",
    quiz: {
      question: "What is a major benefit of memoryview?",
      options: ["Avoiding unnecessary data copies", "Sorting values", "Creating strings"],
      answer: "Avoiding unnecessary data copies"
    }
  },

  {
    id: "object",
    category: "Built-in Functions",
    name: "object()",
    tamilName: "Base Object",
    description: "Creates a new featureless base object.",
    tamilDescription: "Python-ன் அடிப்படை object ஒன்றை உருவாக்குகிறது.",
    syntax: "object()",
    parameters: ["No parameters"],
    returns: "New object",
    example: `item = object()

print(type(item))
print(isinstance(item, object))`,
    output: `<class 'object'>
True`,
    realWorld: "Creating unique placeholder objects and understanding Python's object model.",
    mistakes: "Expecting object() to accept arbitrary attributes.",
    tamilMistakes: "பொதுவான object instance-க்கு புதிய attributes சேர்க்க முடியாது.",
    exercise: "Create an object and check its type.",
    quiz: {
      question: "What is object()?",
      options: ["Base object constructor", "List constructor", "Loop"],
      answer: "Base object constructor"
    }
  },

  {
    id: "super",
    category: "Built-in Functions",
    name: "super()",
    tamilName: "Parent Class Access",
    description: "Returns a proxy that delegates method calls to a parent or next class in the method resolution order.",
    tamilDescription: "Inheritance-ல் parent அல்லது அடுத்த class-ன் methods-ஐ அணுக உதவுகிறது.",
    syntax: "super()",
    parameters: ["Usually no explicit parameters in modern Python code"],
    returns: "Super proxy",
    example: `class Animal:
    def speak(self):
        print("Animal sound")

class Dog(Animal):
    def speak(self):
        super().speak()
        print("Dog sound")

Dog().speak()`,
    output: `Animal sound
Dog sound`,
    realWorld: "Reusing parent class behavior in object-oriented programming.",
    mistakes: "Forgetting to call the correct parent method.",
    tamilMistakes: "Parent class-ல் உள்ள சரியான method-ஐ அழைக்க வேண்டும்.",
    exercise: "Create a child class that uses super() in __init__.",
    quiz: {
      question: "Why is super() commonly used?",
      options: ["To access parent class behavior", "To create a list", "To count values"],
      answer: "To access parent class behavior"
    }
  }

];

const lessonsPart6 = [

  {
    id: "open",
    category: "Built-in Functions",
    name: "open()",
    description: "Opens a file and returns a file object.",
    tamilDescription: "ஒரு file-ஐ திறந்து file object தருகிறது.",
    syntax: "open(file, mode='r', encoding=None)",
    parameters: ["file: File path", "mode: Reading or writing mode", "encoding: Text encoding"],
    returns: "File object",
    example: `with open("data.txt", "w", encoding="utf-8") as file:
    file.write("Hello Python")

with open("data.txt", "r", encoding="utf-8") as file:
    print(file.read())`,
    output: `Hello Python`,
    realWorld: "Reading and writing files.",
    mistakes: "Forgetting to close files or specify a suitable encoding.",
    exercise: "Create a text file and write your name.",
    quiz: {
      question: "Which mode is used to read a file?",
      options: ["r", "w", "a"],
      answer: "r"
    }
  },

  {
    id: "compile",
    category: "Built-in Functions",
    name: "compile()",
    description: "Compiles source code into a code object.",
    tamilDescription: "Python source code-ஐ code object-ஆக compile செய்கிறது.",
    syntax: "compile(source, filename, mode)",
    parameters: ["source: Code or AST", "filename: Source filename label", "mode: 'exec', 'eval' or 'single'"],
    returns: "Code object",
    example: `code = compile("print(10 + 20)", "<example>", "exec")
print(type(code))`,
    output: `<class 'code'>`,
    realWorld: "Used by tools that analyze or compile Python code.",
    mistakes: "Using a mode that does not match the source.",
    exercise: "Compile the expression '5 * 5' using eval mode.",
    quiz: {
      question: "What does compile() return?",
      options: ["Code object", "List", "String"],
      answer: "Code object"
    }
  },

  {
    id: "globals",
    category: "Built-in Functions",
    name: "globals()",
    description: "Returns the current global symbol table as a dictionary.",
    tamilDescription: "தற்போதைய global variables-ஐ dictionary வடிவில் தருகிறது.",
    syntax: "globals()",
    parameters: ["No parameters"],
    returns: "Dictionary",
    example: `course = "Python"

result = globals()

print(result["course"])`,
    output: `Python`,
    realWorld: "Inspecting global names in debugging tools.",
    mistakes: "Assuming globals() returns only variables created in one function.",
    exercise: "Create a global variable and inspect it with globals().",
    quiz: {
      question: "What does globals() return?",
      options: ["Dictionary", "Tuple", "Integer"],
      answer: "Dictionary"
    }
  },

  {
    id: "locals",
    category: "Built-in Functions",
    name: "locals()",
    description: "Returns the current local symbol table as a mapping.",
    tamilDescription: "தற்போதைய local scope-ல் உள்ள பெயர்களைக் காட்டுகிறது.",
    syntax: "locals()",
    parameters: ["No parameters"],
    returns: "Mapping",
    example: `def student():
    name = "Arun"
    age = 20
    print(locals())

student()`,
    output: `{'name': 'Arun', 'age': 20}`,
    realWorld: "Inspecting local variables during debugging.",
    mistakes: "Trying to modify local variables reliably through the returned mapping.",
    exercise: "Create a function with two local variables and inspect locals().",
    quiz: {
      question: "Which function inspects local scope?",
      options: ["globals()", "locals()", "vars()"],
      answer: "locals()"
    }
  },

  {
    id: "breakpoint",
    category: "Built-in Functions",
    name: "breakpoint()",
    description: "Enters the configured debugger at the current location.",
    tamilDescription: "Program ஓடும் இடத்தில் debugger-ஐத் தொடங்குகிறது.",
    syntax: "breakpoint()",
    parameters: ["No required parameters"],
    returns: "Usually None",
    example: `x = 10

breakpoint()

print(x)`,
    output: `Execution pauses in the debugger when debugging is enabled.`,
    realWorld: "Finding and investigating program errors.",
    mistakes: "Leaving debugging breakpoints in production code.",
    exercise: "Try breakpoint() in a small local Python program.",
    quiz: {
      question: "What is breakpoint() mainly used for?",
      options: ["Debugging", "Sorting", "File writing"],
      answer: "Debugging"
    }
  },

  {
    id: "property",
    category: "Built-in Functions",
    name: "property()",
    description: "Creates a managed attribute using getter, setter and deleter methods.",
    tamilDescription: "Class-ல் attribute access-ஐ கட்டுப்படுத்த உதவுகிறது.",
    syntax: "property(fget, fset, fdel, doc)",
    parameters: ["fget: Getter", "fset: Setter", "fdel: Deleter", "doc: Documentation"],
    returns: "Property object",
    example: `class Student:
    def __init__(self):
        self._name = "Arun"

    @property
    def name(self):
        return self._name

student = Student()
print(student.name)`,
    output: `Arun`,
    realWorld: "Controlling access to class attributes.",
    mistakes: "Forgetting to return the underlying value in the getter.",
    exercise: "Create a class with a property called age.",
    quiz: {
      question: "What does property() help create?",
      options: ["Managed attributes", "Loops", "Files"],
      answer: "Managed attributes"
    }
  },

  {
    id: "staticmethod",
    category: "Built-in Functions",
    name: "staticmethod()",
    description: "Transforms a method into a static method that receives no automatic instance or class argument.",
    tamilDescription: "Instance அல்லது class argument தானாகப் பெறாத static method உருவாக்குகிறது.",
    syntax: "staticmethod(function)",
    parameters: ["function: Method to transform"],
    returns: "Static method descriptor",
    example: `class Calculator:
    @staticmethod
    def add(a, b):
        return a + b

print(Calculator.add(10, 20))`,
    output: `30`,
    realWorld: "Grouping related utility functions inside a class.",
    mistakes: "Using staticmethod when instance data is required.",
    exercise: "Create a static method that multiplies two numbers.",
    quiz: {
      question: "Does a static method receive self automatically?",
      options: ["Yes", "No", "Only in subclasses"],
      answer: "No"
    }
  },

  {
    id: "classmethod",
    category: "Built-in Functions",
    name: "classmethod()",
    description: "Transforms a method into a class method that receives the class as its first argument.",
    tamilDescription: "Class-ஐ முதல் argument-ஆகப் பெறும் method உருவாக்குகிறது.",
    syntax: "classmethod(function)",
    parameters: ["function: Method to transform"],
    returns: "Class method descriptor",
    example: `class Student:
    school = "ABC School"

    @classmethod
    def get_school(cls):
        return cls.school

print(Student.get_school())`,
    output: `ABC School`,
    realWorld: "Creating alternative class constructors and class-level operations.",
    mistakes: "Using self instead of cls when writing a class method.",
    exercise: "Create a class method that returns a class variable.",
    quiz: {
      question: "What does a class method receive first?",
      options: ["self", "cls", "None"],
      answer: "cls"
    }
  },

  {
    id: "aiter",
    category: "Built-in Functions",
    name: "aiter()",
    description: "Returns an asynchronous iterator from an asynchronous iterable.",
    tamilDescription: "Asynchronous iterable-லிருந்து asynchronous iterator தருகிறது.",
    syntax: "aiter(async_iterable)",
    parameters: ["async_iterable: Asynchronous iterable"],
    returns: "Asynchronous iterator",
    example: `async def read_items(items):
    iterator = aiter(items)
    print(await anext(iterator))`,
    output: `Displays the first asynchronous item when run in an async context.`,
    realWorld: "Working with asynchronous data streams.",
    mistakes: "Trying to use aiter() with a normal list.",
    exercise: "Explore aiter() with an async generator.",
    quiz: {
      question: "Which type of iterable does aiter() require?",
      options: ["Normal iterable", "Asynchronous iterable", "Integer"],
      answer: "Asynchronous iterable"
    }
  },

  {
    id: "anext",
    category: "Built-in Functions",
    name: "anext()",
    tamilName: "Next asynchronous item",
    description: "Retrieves the next item from an asynchronous iterator.",
    tamilDescription: "Asynchronous iterator-ல் அடுத்த item-ஐப் பெறுகிறது.",
    syntax: "anext(async_iterator, default)",
    parameters: ["async_iterator: Asynchronous iterator", "default: Optional fallback value"],
    returns: "Awaitable for the next item",
    example: `async def generate():
    yield 10
    yield 20

async def main():
    iterator = aiter(generate())
    print(await anext(iterator))
    print(await anext(iterator))`,
    output: `10
20`,
    realWorld: "Processing asynchronous streams one item at a time.",
    mistakes: "Forgetting to use await with anext().",
    exercise: "Retrieve two values from an asynchronous generator.",
    quiz: {
      question: "What keyword is used with anext()?",
      options: ["await", "yield", "class"],
      answer: "await"
    }
  }

];

const lessonsPart7 = [

  {
    id: "str_upper",
    category: "String Methods",
    name: "upper()",
    description: "Converts all letters in a string to uppercase.",
    tamilDescription: "String-ல் உள்ள எழுத்துகளை Capital letters-ஆக மாற்றுகிறது.",
    syntax: "string.upper()",
    parameters: ["No parameters"],
    returns: "New string",
    example: `name = "python"
print(name.upper())`,
    output: `PYTHON`,
    realWorld: "Standardizing text for comparisons.",
    mistakes: "Thinking the original string changes.",
    exercise: "Convert 'hello world' into uppercase.",
    quiz: {
      question: "What does 'python'.upper() return?",
      options: ["python", "PYTHON", "Python"],
      answer: "PYTHON"
    }
  },

  {
    id: "str_lower",
    category: "String Methods",
    name: "lower()",
    description: "Converts all letters into lowercase.",
    tamilDescription: "எல்லா எழுத்துகளையும் Small letters-ஆக மாற்றுகிறது.",
    syntax: "string.lower()",
    parameters: ["No parameters"],
    returns: "New string",
    example: `name = "PYTHON"
print(name.lower())`,
    output: `python`,
    realWorld: "Case-insensitive text comparisons.",
    mistakes: "Expecting numbers and symbols to change.",
    exercise: "Convert 'HELLO' into lowercase.",
    quiz: {
      question: "What does 'HELLO'.lower() return?",
      options: ["hello", "HELLO", "Hello"],
      answer: "hello"
    }
  },

  {
    id: "str_capitalize",
    category: "String Methods",
    name: "capitalize()",
    description: "Capitalizes the first character and lowercases the remaining characters.",
    tamilDescription: "முதல் எழுத்தை Capital-ஆகவும் மீதியை lowercase-ஆகவும் மாற்றுகிறது.",
    syntax: "string.capitalize()",
    parameters: ["No parameters"],
    returns: "New string",
    example: `text = "pYTHON PROGRAMMING"
print(text.capitalize())`,
    output: `Python programming`,
    realWorld: "Formatting sentence beginnings.",
    mistakes: "Assuming every word becomes capitalized.",
    exercise: "Capitalize 'welcome to python'.",
    quiz: {
      question: "Does capitalize() capitalize every word?",
      options: ["Yes", "No", "Only numbers"],
      answer: "No"
    }
  },

  {
    id: "str_title",
    category: "String Methods",
    name: "title()",
    description: "Returns a title-cased version of a string.",
    tamilDescription: "ஒவ்வொரு வார்த்தையின் தொடக்க எழுத்தையும் Capital-ஆக மாற்றுகிறது.",
    syntax: "string.title()",
    parameters: ["No parameters"],
    returns: "New string",
    example: `text = "python programming language"
print(text.title())`,
    output: `Python Programming Language`,
    realWorld: "Formatting headings and names.",
    mistakes: "Assuming title casing handles every name convention perfectly.",
    exercise: "Convert 'data engineering course' into title case.",
    quiz: {
      question: "What does title() do?",
      options: ["Capitalizes each word's beginning", "Removes spaces", "Counts characters"],
      answer: "Capitalizes each word's beginning"
    }
  },

  {
    id: "str_swapcase",
    category: "String Methods",
    name: "swapcase()",
    description: "Changes uppercase letters to lowercase and lowercase letters to uppercase.",
    tamilDescription: "Capital letters-ஐ small letters-ஆகவும் அதற்கு மாறாகவும் மாற்றுகிறது.",
    syntax: "string.swapcase()",
    parameters: ["No parameters"],
    returns: "New string",
    example: `text = "PyThOn"
print(text.swapcase())`,
    output: `pYtHoN`,
    realWorld: "Changing text letter casing.",
    mistakes: "Expecting spaces and punctuation to change.",
    exercise: "Apply swapcase() to 'HELLO python'.",
    quiz: {
      question: "What does 'AbC'.swapcase() return?",
      options: ["aBc", "ABC", "abc"],
      answer: "aBc"
    }
  },

  {
    id: "str_strip",
    category: "String Methods",
    name: "strip()",
    description: "Removes leading and trailing characters, whitespace by default.",
    tamilDescription: "String-ன் தொடக்கம் மற்றும் முடிவில் உள்ள whitespace-ஐ நீக்குகிறது.",
    syntax: "string.strip(chars=None)",
    parameters: ["chars: Optional set of characters to remove"],
    returns: "New string",
    example: `text = "  Python  "
print(text.strip())`,
    output: `Python`,
    realWorld: "Cleaning user input and imported text.",
    mistakes: "Thinking strip() removes spaces inside the string.",
    exercise: "Remove surrounding spaces from ' Chennai '.",
    quiz: {
      question: "Does strip() remove spaces in the middle?",
      options: ["Yes", "No", "Always"],
      answer: "No"
    }
  },

  {
    id: "str_lstrip",
    category: "String Methods",
    name: "lstrip()",
    description: "Removes leading whitespace or specified characters.",
    tamilDescription: "String-ன் இடது பக்கத்தில் உள்ள whitespace-ஐ நீக்குகிறது.",
    syntax: "string.lstrip(chars=None)",
    parameters: ["chars: Optional characters to remove"],
    returns: "New string",
    example: `text = "   Python"
print(text.lstrip())`,
    output: `Python`,
    realWorld: "Cleaning the beginning of text records.",
    mistakes: "Expecting lstrip() to remove trailing spaces.",
    exercise: "Remove leading spaces from a string.",
    quiz: {
      question: "Which side does lstrip() clean?",
      options: ["Left", "Right", "Both"],
      answer: "Left"
    }
  },

  {
    id: "str_rstrip",
    category: "String Methods",
    name: "rstrip()",
    description: "Removes trailing whitespace or specified characters.",
    tamilDescription: "String-ன் வலது பக்கத்தில் உள்ள whitespace-ஐ நீக்குகிறது.",
    syntax: "string.rstrip(chars=None)",
    parameters: ["chars: Optional characters to remove"],
    returns: "New string",
    example: `text = "Python   "
print(text.rstrip())`,
    output: `Python`,
    realWorld: "Cleaning line endings and trailing spaces.",
    mistakes: "Expecting rstrip() to remove leading spaces.",
    exercise: "Remove trailing spaces from a string.",
    quiz: {
      question: "Which side does rstrip() clean?",
      options: ["Left", "Right", "Both"],
      answer: "Right"
    }
  },

  {
    id: "str_find",
    category: "String Methods",
    name: "find()",
    description: "Returns the lowest index where a substring is found, or -1 if not found.",
    tamilDescription: "ஒரு substring எங்கு தொடங்குகிறது என்று index தருகிறது; கிடைக்காவிட்டால் -1 தருகிறது.",
    syntax: "string.find(sub, start, end)",
    parameters: [
      "sub: Substring to search",
      "start: Optional starting index",
      "end: Optional ending index"
    ],
    returns: "Integer index or -1",
    example: `text = "Python Programming"
print(text.find("Pro"))
print(text.find("Java"))`,
    output: `7
-1`,
    realWorld: "Searching for text inside strings.",
    mistakes: "Expecting find() to raise an exception when text is missing.",
    exercise: "Find the index of 'thon' in 'Python'.",
    quiz: {
      question: "What does find() return if text is absent?",
      options: ["0", "-1", "None"],
      answer: "-1"
    }
  },

  {
    id: "str_index",
    category: "String Methods",
    name: "index()",
    description: "Returns the lowest index where a substring is found.",
    tamilDescription: "கிடைக்கும் முதல் substring-ன் index-ஐத் தருகிறது.",
    syntax: "string.index(sub, start, end)",
    parameters: [
      "sub: Substring to search",
      "start: Optional starting index",
      "end: Optional ending index"
    ],
    returns: "Integer index",
    example: `text = "Python Programming"
print(text.index("Pro"))`,
    output: `7`,
    realWorld: "Finding positions of known text.",
    mistakes: "Not handling ValueError when the substring is absent.",
    exercise: "Find the index of 'th' in 'Python'.",
    quiz: {
      question: "What happens if index() cannot find the substring?",
      options: ["Returns -1", "Raises ValueError", "Returns 0"],
      answer: "Raises ValueError"
    }
  },

  {
    id: "str_count",
    category: "String Methods",
    name: "count()",
    description: "Counts non-overlapping occurrences of a substring.",
    tamilDescription: "ஒரு substring எத்தனை முறை வருகிறது என்று கணக்கிடுகிறது.",
    syntax: "string.count(sub, start, end)",
    parameters: ["sub: Substring to count", "start/end: Optional search range"],
    returns: "Integer",
    example: `text = "banana"
print(text.count("a"))
print(text.count("na"))`,
    output: `3
2`,
    realWorld: "Counting repeated words or characters.",
    mistakes: "Expecting overlapping matches to be counted.",
    exercise: "Count 'p' in 'apple pie'.",
    quiz: {
      question: "What does 'banana'.count('a') return?",
      options: ["2", "3", "4"],
      answer: "3"
    }
  },

  {
    id: "str_replace",
    category: "String Methods",
    name: "replace()",
    description: "Returns a copy with occurrences of a substring replaced.",
    tamilDescription: "ஒரு text-ஐ மற்றொரு text-ஆக மாற்றுகிறது.",
    syntax: "string.replace(old, new, count=-1)",
    parameters: [
      "old: Text to replace",
      "new: Replacement text",
      "count: Maximum replacements"
    ],
    returns: "New string",
    example: `text = "I like Java"
print(text.replace("Java", "Python"))`,
    output: `I like Python`,
    realWorld: "Cleaning and updating text values.",
    mistakes: "Assuming replace() changes the original string.",
    exercise: "Replace 'bad' with 'good' in a sentence.",
    quiz: {
      question: "Does replace() modify the original string?",
      options: ["Yes", "No", "Only sometimes"],
      answer: "No"
    }
  },

  {
    id: "str_split",
    category: "String Methods",
    name: "split()",
    description: "Splits a string into a list of substrings.",
    tamilDescription: "ஒரு string-ஐ பிரித்து list-ஆக மாற்றுகிறது.",
    syntax: "string.split(sep=None, maxsplit=-1)",
    parameters: ["sep: Separator", "maxsplit: Maximum number of splits"],
    returns: "List",
    example: `text = "Python is easy"
print(text.split())`,
    output: `['Python', 'is', 'easy']`,
    realWorld: "Splitting CSV-like text and user input.",
    mistakes: "Assuming split(',') handles every CSV quoting rule.",
    exercise: "Split 'red,green,blue' using comma.",
    quiz: {
      question: "What does split() return?",
      options: ["List", "Tuple", "Integer"],
      answer: "List"
    }
  },

  {
    id: "str_rsplit",
    category: "String Methods",
    name: "rsplit()",
    description: "Splits a string starting from the right.",
    tamilDescription: "String-ஐ வலது பக்கத்திலிருந்து பிரிக்கிறது.",
    syntax: "string.rsplit(sep=None, maxsplit=-1)",
    parameters: ["sep: Separator", "maxsplit: Maximum number of splits"],
    returns: "List",
    example: `text = "one-two-three"
print(text.rsplit("-", 1))`,
    output: `['one-two', 'three']`,
    realWorld: "Splitting file names and suffixes.",
    mistakes: "Confusing rsplit() with rstrip().",
    exercise: "Split 'a-b-c' once from the right.",
    quiz: {
      question: "Which side does rsplit() start splitting from?",
      options: ["Left", "Right", "Middle"],
      answer: "Right"
    }
  },

  {
    id: "str_join",
    category: "String Methods",
    name: "join()",
    description: "Joins iterable strings using the string as a separator.",
    tamilDescription: "பல strings-ஐ ஒரு separator மூலம் இணைக்கிறது.",
    syntax: "separator.join(iterable)",
    parameters: ["iterable: Iterable containing strings"],
    returns: "String",
    example: `words = ["Python", "is", "easy"]
print(" ".join(words))`,
    output: `Python is easy`,
    realWorld: "Building sentences and formatted text.",
    mistakes: "Passing non-string items without converting them.",
    exercise: "Join three city names using commas.",
    quiz: {
      question: "What does '-'.join(['A', 'B']) return?",
      options: ["A-B", "AB", "A B"],
      answer: "A-B"
    }
  }

];

const lessonsPart8 = [

  {
    id: "str_startswith",
    category: "String Methods",
    name: "startswith()",
    description: "Checks whether a string starts with a specified prefix.",
    tamilDescription: "String குறிப்பிட்ட text-ல் தொடங்குகிறதா என்று சரிபார்க்கிறது.",
    syntax: "string.startswith(prefix, start, end)",
    parameters: ["prefix: Text to check", "start/end: Optional range"],
    returns: "Boolean",
    example: `text = "Python Programming"
print(text.startswith("Python"))
print(text.startswith("Java"))`,
    output: `True
False`,
    realWorld: "Checking file prefixes and text patterns.",
    mistakes: "Ignoring case sensitivity.",
    exercise: "Check whether 'Data Engineering' starts with 'Data'.",
    quiz: {
      question: "'Python'.startswith('Py') returns?",
      options: ["True", "False", "None"],
      answer: "True"
    }
  },

  {
    id: "str_endswith",
    category: "String Methods",
    name: "endswith()",
    description: "Checks whether a string ends with a specified suffix.",
    tamilDescription: "String குறிப்பிட்ட text-ல் முடிகிறதா என்று சரிபார்க்கிறது.",
    syntax: "string.endswith(suffix, start, end)",
    parameters: ["suffix: Text to check", "start/end: Optional range"],
    returns: "Boolean",
    example: `filename = "report.csv"
print(filename.endswith(".csv"))`,
    output: `True`,
    realWorld: "Checking file extensions.",
    mistakes: "Assuming it ignores uppercase and lowercase differences.",
    exercise: "Check whether 'photo.png' ends with '.png'.",
    quiz: {
      question: "'data.txt'.endswith('.csv') returns?",
      options: ["True", "False", "Error"],
      answer: "False"
    }
  },

  {
    id: "str_isalpha",
    category: "String Methods",
    name: "isalpha()",
    description: "Checks whether all characters are alphabetic and the string is not empty.",
    tamilDescription: "String-ல் எழுத்துகள் மட்டுமே உள்ளனவா என்று சரிபார்க்கிறது.",
    syntax: "string.isalpha()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("Python".isalpha())
print("Python123".isalpha())`,
    output: `True
False`,
    realWorld: "Basic text validation.",
    mistakes: "Thinking spaces are accepted.",
    exercise: "Check whether 'Chennai' contains only letters.",
    quiz: {
      question: "'Hello World'.isalpha() returns?",
      options: ["True", "False", "None"],
      answer: "False"
    }
  },

  {
    id: "str_isdigit",
    category: "String Methods",
    name: "isdigit()",
    description: "Checks whether all characters are digits.",
    tamilDescription: "String-ல் உள்ள அனைத்து characters-ம் digit-ஆக உள்ளனவா என்று சரிபார்க்கிறது.",
    syntax: "string.isdigit()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("12345".isdigit())
print("12.5".isdigit())`,
    output: `True
False`,
    realWorld: "Basic validation of numeric text.",
    mistakes: "Assuming decimal points and negative signs count as digits.",
    exercise: "Check whether '2026' contains only digits.",
    quiz: {
      question: "'12.5'.isdigit() returns?",
      options: ["True", "False", "Error"],
      answer: "False"
    }
  },

  {
    id: "str_isdecimal",
    category: "String Methods",
    name: "isdecimal()",
    description: "Checks whether all characters are decimal characters.",
    tamilDescription: "String-ல் decimal digits மட்டுமே உள்ளனவா என்று சரிபார்க்கிறது.",
    syntax: "string.isdecimal()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("123".isdecimal())
print("²".isdecimal())`,
    output: `True
False`,
    realWorld: "Validating decimal digit text.",
    mistakes: "Confusing isdecimal() with isdigit() and isnumeric().",
    exercise: "Test '456' using isdecimal().",
    quiz: {
      question: "Is '²'.isdecimal() True?",
      options: ["Yes", "No"],
      answer: "No"
    }
  },

  {
    id: "str_isnumeric",
    category: "String Methods",
    name: "isnumeric()",
    description: "Checks whether all characters are numeric characters.",
    tamilDescription: "String-ல் உள்ள characters அனைத்தும் numeric-ஆக உள்ளனவா என்று பார்க்கிறது.",
    syntax: "string.isnumeric()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("123".isnumeric())
print("²".isnumeric())`,
    output: `True
True`,
    realWorld: "Checking numeric text in different writing systems.",
    mistakes: "Assuming every numeric character can be converted directly using int().",
    exercise: "Check '789' using isnumeric().",
    quiz: {
      question: "Which method accepts more numeric characters: isdecimal() or isnumeric()?",
      options: ["isdecimal()", "isnumeric()"],
      answer: "isnumeric()"
    }
  },

  {
    id: "str_isspace",
    category: "String Methods",
    name: "isspace()",
    description: "Checks whether all characters are whitespace characters.",
    tamilDescription: "String முழுவதும் spaces அல்லது whitespace characters-ஆக உள்ளனவா என்று பார்க்கிறது.",
    syntax: "string.isspace()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("   ".isspace())
print(" Hi ".isspace())`,
    output: `True
False`,
    realWorld: "Detecting blank text input.",
    mistakes: "Thinking an empty string returns True.",
    exercise: "Check whether a tab character is whitespace.",
    quiz: {
      question: "What does ''.isspace() return?",
      options: ["True", "False"],
      answer: "False"
    }
  },

  {
    id: "str_isalnum",
    category: "String Methods",
    name: "isalnum()",
    description: "Checks whether all characters are letters or numbers.",
    tamilDescription: "String-ல் எழுத்துகள் அல்லது எண்கள் மட்டுமே உள்ளனவா என்று பார்க்கிறது.",
    syntax: "string.isalnum()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("Python123".isalnum())
print("Python 123".isalnum())`,
    output: `True
False`,
    realWorld: "Basic username character validation.",
    mistakes: "Assuming spaces and punctuation are allowed.",
    exercise: "Check 'Data2026' using isalnum().",
    quiz: {
      question: "'ABC123'.isalnum() returns?",
      options: ["True", "False"],
      answer: "True"
    }
  },

  {
    id: "str_islower",
    category: "String Methods",
    name: "islower()",
    description: "Checks whether all cased characters are lowercase.",
    tamilDescription: "எழுத்துகள் lowercase-ஆக உள்ளனவா என்று சரிபார்க்கிறது.",
    syntax: "string.islower()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("python".islower())
print("Python".islower())`,
    output: `True
False`,
    realWorld: "Checking text casing.",
    mistakes: "Forgetting that strings without cased characters return False.",
    exercise: "Test 'hello123' using islower().",
    quiz: {
      question: "'hello'.islower() returns?",
      options: ["True", "False"],
      answer: "True"
    }
  },

  {
    id: "str_isupper",
    category: "String Methods",
    name: "isupper()",
    description: "Checks whether all cased characters are uppercase.",
    tamilDescription: "எழுத்துகள் uppercase-ஆக உள்ளனவா என்று சரிபார்க்கிறது.",
    syntax: "string.isupper()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("PYTHON".isupper())
print("Python".isupper())`,
    output: `True
False`,
    realWorld: "Checking uppercase text fields.",
    mistakes: "Thinking digits affect the result.",
    exercise: "Test 'HELLO123' using isupper().",
    quiz: {
      question: "'HELLO123'.isupper() returns?",
      options: ["True", "False"],
      answer: "True"
    }
  }

];

const lessonsPart9 = [

  {
    id: "str_istitle",
    category: "String Methods",
    name: "istitle()",
    description: "Checks whether a string follows title-case rules.",
    tamilDescription: "ஒவ்வொரு வார்த்தையும் Title Case முறையில் உள்ளதா என்று பார்க்கிறது.",
    syntax: "string.istitle()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("Hello World".istitle())
print("hello world".istitle())`,
    output: `True
False`,
    realWorld: "Checking title formatting.",
    mistakes: "Assuming every word must contain only one capital letter.",
    exercise: "Check 'Python Programming' using istitle().",
    quiz: {
      question: "'Hello World'.istitle() returns?",
      options: ["True", "False"],
      answer: "True"
    }
  },

  {
    id: "str_isidentifier",
    category: "String Methods",
    name: "isidentifier()",
    description: "Checks whether a string is a valid Python identifier.",
    tamilDescription: "ஒரு string Python variable name-ஆக பயன்படுத்த முடியுமா என்று பார்க்கிறது.",
    syntax: "string.isidentifier()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("student_name".isidentifier())
print("student-name".isidentifier())`,
    output: `True
False`,
    realWorld: "Validating variable or field names.",
    mistakes: "Assuming a valid identifier can also be a Python keyword.",
    exercise: "Check whether 'total_marks' is a valid identifier.",
    quiz: {
      question: "Is 'first-name' a valid identifier?",
      options: ["Yes", "No"],
      answer: "No"
    }
  },

  {
    id: "str_isprintable",
    category: "String Methods",
    name: "isprintable()",
    description: "Checks whether all characters are printable.",
    tamilDescription: "String-ல் உள்ள எல்லா characters-ம் printable-ஆக உள்ளனவா என்று பார்க்கிறது.",
    syntax: "string.isprintable()",
    parameters: ["No parameters"],
    returns: "Boolean",
    example: `print("Hello".isprintable())
print("Hello\\nWorld".isprintable())`,
    output: `True
False`,
    realWorld: "Checking text before display or export.",
    mistakes: "Forgetting that newline and tab characters are not printable.",
    exercise: "Check whether 'Python' is printable.",
    quiz: {
      question: "Is a newline character printable?",
      options: ["Yes", "No"],
      answer: "No"
    }
  },

  {
    id: "str_zfill",
    category: "String Methods",
    name: "zfill()",
    description: "Pads a string on the left with zeros to reach a specified width.",
    tamilDescription: "குறிப்பிட்ட நீளம் வரும்வரை இடது பக்கத்தில் zero சேர்க்கிறது.",
    syntax: "string.zfill(width)",
    parameters: ["width: Minimum total width"],
    returns: "New string",
    example: `number = "42"
print(number.zfill(5))`,
    output: `00042`,
    realWorld: "Formatting IDs and numeric codes.",
    mistakes: "Thinking zfill() truncates longer strings.",
    exercise: "Make '75' five characters wide using zfill().",
    quiz: {
      question: "'42'.zfill(4) returns?",
      options: ["0042", "4200", "00042"],
      answer: "0042"
    }
  },

  {
    id: "str_center",
    category: "String Methods",
    name: "center()",
    description: "Centers a string inside a field of a specified width.",
    tamilDescription: "ஒரு string-ஐ குறிப்பிட்ட width-க்குள் நடுவில் வைக்கிறது.",
    syntax: "string.center(width, fillchar=' ')",
    parameters: ["width: Total width", "fillchar: Optional single character"],
    returns: "New string",
    example: `print("Python".center(10, "-"))`,
    output: `--Python--`,
    realWorld: "Formatting console output and reports.",
    mistakes: "Providing a fill character longer than one character.",
    exercise: "Center 'Data' in a width of 10 using '*'.",
    quiz: {
      question: "What does center() do?",
      options: ["Centers text", "Counts text", "Deletes text"],
      answer: "Centers text"
    }
  },

  {
    id: "str_ljust",
    category: "String Methods",
    name: "ljust()",
    description: "Left-aligns a string within a specified width.",
    tamilDescription: "String-ஐ இடது பக்கமாக align செய்கிறது.",
    syntax: "string.ljust(width, fillchar=' ')",
    parameters: ["width: Total width", "fillchar: Optional single character"],
    returns: "New string",
    example: `print("Hi".ljust(6, "-"))`,
    output: `Hi----`,
    realWorld: "Creating aligned text columns.",
    mistakes: "Confusing ljust() with rjust().",
    exercise: "Left-align 'SQL' in a width of 8.",
    quiz: {
      question: "Which side is the text aligned to?",
      options: ["Left", "Right", "Center"],
      answer: "Left"
    }
  },

  {
    id: "str_rjust",
    category: "String Methods",
    name: "rjust()",
    description: "Right-aligns a string within a specified width.",
    tamilDescription: "String-ஐ வலது பக்கமாக align செய்கிறது.",
    syntax: "string.rjust(width, fillchar=' ')",
    parameters: ["width: Total width", "fillchar: Optional single character"],
    returns: "New string",
    example: `print("Hi".rjust(6, "-"))`,
    output: `----Hi`,
    realWorld: "Aligning numbers in reports.",
    mistakes: "Confusing right alignment with reversing the text.",
    exercise: "Right-align 'SQL' in a width of 8.",
    quiz: {
      question: "Does rjust() reverse the string?",
      options: ["Yes", "No"],
      answer: "No"
    }
  },

  {
    id: "str_partition",
    category: "String Methods",
    name: "partition()",
    description: "Splits a string into three parts around the first separator.",
    tamilDescription: "முதல் separator-ஐ வைத்து string-ஐ மூன்று பகுதிகளாகப் பிரிக்கிறது.",
    syntax: "string.partition(sep)",
    parameters: ["sep: Separator string"],
    returns: "Three-item tuple",
    example: `text = "name=Santhosh"
print(text.partition("="))`,
    output: `('name', '=', 'Santhosh')`,
    realWorld: "Parsing simple key-value text.",
    mistakes: "Expecting a list instead of a tuple.",
    exercise: "Partition 'city:Chennai' using ':'.",
    quiz: {
      question: "How many items does partition() return?",
      options: ["2", "3", "4"],
      answer: "3"
    }
  },

  {
    id: "str_rpartition",
    category: "String Methods",
    name: "rpartition()",
    description: "Splits a string into three parts around the last separator.",
    tamilDescription: "கடைசி separator-ஐ வைத்து string-ஐ மூன்று பகுதிகளாகப் பிரிக்கிறது.",
    syntax: "string.rpartition(sep)",
    parameters: ["sep: Separator string"],
    returns: "Three-item tuple",
    example: `text = "a-b-c"
print(text.rpartition("-"))`,
    output: `('a-b', '-', 'c')`,
    realWorld: "Splitting text at its final delimiter.",
    mistakes: "Confusing it with rsplit().",
    exercise: "Use rpartition() on 'one/two/three' with '/'.",
    quiz: {
      question: "Which separator does rpartition() use?",
      options: ["First", "Last", "All"],
      answer: "Last"
    }
  },

  {
    id: "str_expandtabs",
    category: "String Methods",
    name: "expandtabs()",
    description: "Replaces tab characters with spaces.",
    tamilDescription: "Tab characters-ஐ spaces-ஆக விரிவாக்குகிறது.",
    syntax: "string.expandtabs(tabsize=8)",
    parameters: ["tabsize: Number of spaces per tab stop"],
    returns: "New string",
    example: `text = "Name\\tAge"
print(text.expandtabs(4))`,
    output: `Name    Age`,
    realWorld: "Formatting tab-separated text.",
    mistakes: "Assuming each tab always becomes exactly tabsize spaces regardless of column position.",
    exercise: "Expand tabs in 'A\\tB' using tabsize 4.",
    quiz: {
      question: "What does expandtabs() process?",
      options: ["Tab characters", "Numbers", "Only commas"],
      answer: "Tab characters"
    }
  }

];

const lessonsPart10 = [

  {
    id: "list_append",
    category: "List Methods",
    name: "append()",
    description: "Adds one item to the end of a list.",
    tamilDescription: "List-ன் கடைசியில் ஒரு item-ஐ சேர்க்கிறது.",
    syntax: "list.append(item)",
    parameters: ["item: Value to add"],
    returns: "None",
    example: `numbers = [10, 20, 30]
numbers.append(40)
print(numbers)`,
    output: `[10, 20, 30, 40]`,
    realWorld: "Adding new records to a collection.",
    mistakes: "Assigning the result of append() back to the list.",
    exercise: "Append 50 to [10, 20, 30].",
    quiz: {
      question: "Where does append() add an item?",
      options: ["Beginning", "End", "Middle"],
      answer: "End"
    }
  },

  {
    id: "list_extend",
    category: "List Methods",
    name: "extend()",
    description: "Adds all items from an iterable to the end of a list.",
    tamilDescription: "மற்றொரு iterable-ல் உள்ள அனைத்து items-ஐயும் list-ன் கடைசியில் சேர்க்கிறது.",
    syntax: "list.extend(iterable)",
    parameters: ["iterable: Items to add"],
    returns: "None",
    example: `a = [1, 2]
b = [3, 4]
a.extend(b)
print(a)`,
    output: `[1, 2, 3, 4]`,
    realWorld: "Combining multiple collections.",
    mistakes: "Confusing extend() with append().",
    exercise: "Extend [1, 2] using [3, 4, 5].",
    quiz: {
      question: "What does extend() add?",
      options: ["One iterable as one item", "Each item from an iterable", "Only the first item"],
      answer: "Each item from an iterable"
    }
  },

  {
    id: "list_insert",
    category: "List Methods",
    name: "insert()",
    description: "Inserts an item at a specified index.",
    tamilDescription: "குறிப்பிட்ட index-ல் ஒரு item-ஐ சேர்க்கிறது.",
    syntax: "list.insert(index, item)",
    parameters: ["index: Position", "item: Value to insert"],
    returns: "None",
    example: `numbers = [10, 30]
numbers.insert(1, 20)
print(numbers)`,
    output: `[10, 20, 30]`,
    realWorld: "Adding an item at a particular position.",
    mistakes: "Using an index outside the expected position.",
    exercise: "Insert 15 at index 1 in [10, 20, 30].",
    quiz: {
      question: "Which argument comes first in insert()?",
      options: ["Item", "Index", "List"],
      answer: "Index"
    }
  },

  {
    id: "list_remove",
    category: "List Methods",
    name: "remove()",
    description: "Removes the first occurrence of a specified value.",
    tamilDescription: "கொடுக்கப்பட்ட value-ன் முதல் occurrence-ஐ நீக்குகிறது.",
    syntax: "list.remove(value)",
    parameters: ["value: Item to remove"],
    returns: "None",
    example: `numbers = [10, 20, 30, 20]
numbers.remove(20)
print(numbers)`,
    output: `[10, 30, 20]`,
    realWorld: "Removing a known value from a collection.",
    mistakes: "Assuming all matching values are removed.",
    exercise: "Remove 5 from [5, 10, 15].",
    quiz: {
      question: "Does remove() delete every matching value?",
      options: ["Yes", "No"],
      answer: "No"
    }
  },

  {
    id: "list_pop",
    category: "List Methods",
    name: "pop()",
    description: "Removes and returns an item at an index; defaults to the last item.",
    tamilDescription: "குறிப்பிட்ட index-ல் உள்ள item-ஐ நீக்கி அதையே return செய்கிறது.",
    syntax: "list.pop(index=-1)",
    parameters: ["index: Optional position; default is -1"],
    returns: "Removed item",
    example: `numbers = [10, 20, 30]
item = numbers.pop()
print(item)
print(numbers)`,
    output: `30
[10, 20]`,
    realWorld: "Processing the last item in a task queue.",
    mistakes: "Confusing pop() with remove().",
    exercise: "Use pop(0) on [10, 20, 30].",
    quiz: {
      question: "What does pop() return?",
      options: ["The removed item", "The updated list", "None"],
      answer: "The removed item"
    }
  },

  {
    id: "list_clear",
    category: "List Methods",
    name: "clear()",
    description: "Removes all items from a list.",
    tamilDescription: "List-ல் உள்ள அனைத்து items-ஐயும் நீக்குகிறது.",
    syntax: "list.clear()",
    parameters: ["No parameters"],
    returns: "None",
    example: `numbers = [10, 20, 30]
numbers.clear()
print(numbers)`,
    output: `[]`,
    realWorld: "Resetting a temporary collection.",
    mistakes: "Thinking clear() deletes the list variable itself.",
    exercise: "Clear the list ['A', 'B', 'C'].",
    quiz: {
      question: "What remains after clear()?",
      options: ["First item", "Empty list", "Last item"],
      answer: "Empty list"
    }
  },

  {
    id: "list_index",
    category: "List Methods",
    name: "index()",
    description: "Returns the index of the first matching value.",
    tamilDescription: "கொடுக்கப்பட்ட value முதலில் வரும் index-ஐ return செய்கிறது.",
    syntax: "list.index(value, start, end)",
    parameters: ["value: Value to search", "start/end: Optional search range"],
    returns: "Integer index",
    example: `numbers = [10, 20, 30, 20]
print(numbers.index(20))`,
    output: `1`,
    realWorld: "Finding the position of an item.",
    mistakes: "Not handling ValueError when the value is missing.",
    exercise: "Find the index of 30 in [10, 20, 30].",
    quiz: {
      question: "Which matching item's index is returned?",
      options: ["First", "Last", "All"],
      answer: "First"
    }
  },

  {
    id: "list_count",
    category: "List Methods",
    name: "count()",
    description: "Counts how many times a value occurs in a list.",
    tamilDescription: "ஒரு value list-ல் எத்தனை முறை உள்ளது என்று கணக்கிடுகிறது.",
    syntax: "list.count(value)",
    parameters: ["value: Item to count"],
    returns: "Integer",
    example: `numbers = [1, 2, 2, 3, 2]
print(numbers.count(2))`,
    output: `3`,
    realWorld: "Counting repeated values in data.",
    mistakes: "Using count() to count different values at once.",
    exercise: "Count 5 in [5, 2, 5, 3, 5].",
    quiz: {
      question: "What does count() return?",
      options: ["Number of occurrences", "Item position", "List length"],
      answer: "Number of occurrences"
    }
  },

  {
    id: "list_sort",
    category: "List Methods",
    name: "sort()",
    description: "Sorts the list in place.",
    tamilDescription: "List-ஐ அதே இடத்தில் ascending அல்லது descending வரிசையில் sort செய்கிறது.",
    syntax: "list.sort(key=None, reverse=False)",
    parameters: ["key: Optional sorting function", "reverse: True for descending"],
    returns: "None",
    example: `numbers = [30, 10, 20]
numbers.sort()
print(numbers)`,
    output: `[10, 20, 30]`,
    realWorld: "Sorting records before analysis.",
    mistakes: "Expecting sort() to return a new sorted list.",
    exercise: "Sort [9, 2, 5] in descending order.",
    quiz: {
      question: "Does sort() modify the original list?",
      options: ["Yes", "No"],
      answer: "Yes"
    }
  },

  {
    id: "list_reverse",
    category: "List Methods",
    name: "reverse()",
    description: "Reverses the order of items in place.",
    tamilDescription: "List-ல் உள்ள items-ன் வரிசையை தலைகீழாக மாற்றுகிறது.",
    syntax: "list.reverse()",
    parameters: ["No parameters"],
    returns: "None",
    example: `numbers = [10, 20, 30]
numbers.reverse()
print(numbers)`,
    output: `[30, 20, 10]`,
    realWorld: "Reversing the order of collected records.",
    mistakes: "Confusing reverse() with sorting in descending order.",
    exercise: "Reverse ['A', 'B', 'C'].",
    quiz: {
      question: "Does reverse() sort the values?",
      options: ["Yes", "No"],
      answer: "No"
    }
  }

];

const lessonsPart11 = [

  {
    id: "list_copy",
    category: "List Methods",
    name: "copy()",
    description: "Creates a shallow copy of a list.",
    tamilDescription: "ஒரு list-ன் shallow copy-ஐ உருவாக்குகிறது.",
    syntax: "list.copy()",
    parameters: ["No parameters"],
    returns: "New list",
    example: `original = [10, 20, 30]
duplicate = original.copy()

duplicate.append(40)

print(original)
print(duplicate)`,
    output: `[10, 20, 30]
[10, 20, 30, 40]`,
    realWorld: "Creating a separate list before modifying it.",
    mistakes: "Assuming nested objects are also deeply copied.",
    exercise: "Copy [1, 2, 3] and append 4 to the copy.",
    quiz: {
      question: "What type of copy does copy() create?",
      options: ["Shallow copy", "Deep copy", "No copy"],
      answer: "Shallow copy"
    }
  },

  {
    id: "list_comprehension",
    category: "List Operations",
    name: "List Comprehension",
    description: "Creates a new list using an expression and an iterable.",
    tamilDescription: "ஒரு iterable-ல் இருந்து சுருக்கமான syntax மூலம் புதிய list உருவாக்குகிறது.",
    syntax: "[expression for item in iterable if condition]",
    parameters: ["expression: Output value", "iterable: Source data", "condition: Optional filter"],
    returns: "New list",
    example: `numbers = [1, 2, 3, 4, 5]
squares = [n * n for n in numbers]
print(squares)`,
    output: `[1, 4, 9, 16, 25]`,
    realWorld: "Transforming datasets into new lists.",
    mistakes: "Writing overly complicated comprehensions.",
    exercise: "Create a list of even numbers from 1 to 10.",
    quiz: {
      question: "What does list comprehension create?",
      options: ["A new list", "A dictionary", "A string"],
      answer: "A new list"
    }
  },

  {
    id: "list_filter_comprehension",
    category: "List Operations",
    name: "List Comprehension with Condition",
    description: "Creates a list containing only items that satisfy a condition.",
    tamilDescription: "கொடுக்கப்பட்ட condition-ஐ பூர்த்தி செய்யும் items மட்டும் புதிய list-ல் சேர்க்கிறது.",
    syntax: "[item for item in iterable if condition]",
    parameters: ["item: Current value", "condition: Filter condition"],
    returns: "New list",
    example: `numbers = [1, 2, 3, 4, 5, 6]
evens = [n for n in numbers if n % 2 == 0]
print(evens)`,
    output: `[2, 4, 6]`,
    realWorld: "Filtering records based on conditions.",
    mistakes: "Forgetting the if condition.",
    exercise: "Select numbers greater than 5 from [2, 6, 8, 3, 9].",
    quiz: {
      question: "What does the if clause do?",
      options: ["Filters items", "Sorts items", "Deletes the source list"],
      answer: "Filters items"
    }
  },

  {
    id: "list_nested_comprehension",
    category: "List Operations",
    name: "Nested List Comprehension",
    description: "Uses multiple loops inside a list comprehension.",
    tamilDescription: "ஒரே list comprehension-ல் ஒன்றுக்கு மேற்பட்ட loops பயன்படுத்துகிறது.",
    syntax: "[expression for item1 in iterable1 for item2 in iterable2]",
    parameters: ["Multiple iterable and loop variables"],
    returns: "New list",
    example: `pairs = [(x, y) for x in [1, 2] for y in [3, 4]]
print(pairs)`,
    output: `[(1, 3), (1, 4), (2, 3), (2, 4)]`,
    realWorld: "Generating combinations from multiple datasets.",
    mistakes: "Confusing the order of nested loops.",
    exercise: "Generate all pairs from [1, 2] and ['A', 'B'].",
    quiz: {
      question: "How many pairs are generated by two 2-item lists?",
      options: ["2", "4", "6"],
      answer: "4"
    }
  },

  {
    id: "list_slicing",
    category: "List Operations",
    name: "List Slicing",
    description: "Extracts a portion of a list using start, stop and step.",
    tamilDescription: "Start, stop, step பயன்படுத்தி list-ல் ஒரு பகுதியை எடுக்கிறது.",
    syntax: "list[start:stop:step]",
    parameters: ["start: Starting index", "stop: Ending boundary (excluded)", "step: Increment"],
    returns: "New list",
    example: `numbers = [10, 20, 30, 40, 50]
print(numbers[1:4])
print(numbers[::2])`,
    output: `[20, 30, 40]
[10, 30, 50]`,
    realWorld: "Selecting a range of records.",
    mistakes: "Forgetting that the stop index is excluded.",
    exercise: "Extract [20, 30] from [10, 20, 30, 40].",
    quiz: {
      question: "Is the stop index included?",
      options: ["Yes", "No"],
      answer: "No"
    }
  },

  {
    id: "list_unpacking",
    category: "List Operations",
    name: "List Unpacking",
    description: "Assigns list elements to multiple variables.",
    tamilDescription: "List-ல் உள்ள values-ஐ பல variables-க்கு பிரித்து assign செய்கிறது.",
    syntax: "first, second, third = list",
    parameters: ["Variables must match the number of unpacked values unless starred unpacking is used."],
    returns: "Assigned variables",
    example: `numbers = [10, 20, 30]
a, b, c = numbers

print(a, b, c)`,
    output: `10 20 30`,
    realWorld: "Extracting fields from structured records.",
    mistakes: "Using too few or too many variables without starred unpacking.",
    exercise: "Unpack ['Python', 'SQL'] into two variables.",
    quiz: {
      question: "What happens if the number of variables does not match?",
      options: ["ValueError", "Always succeeds", "None"],
      answer: "ValueError"
    }
  },

  {
    id: "list_star_unpacking",
    category: "List Operations",
    name: "Starred Unpacking",
    description: "Collects remaining unpacked values into a list using *.",
    tamilDescription: "மீதமுள்ள values-ஐ * பயன்படுத்தி ஒரு list-ஆகப் பெறுகிறது.",
    syntax: "first, *middle, last = list",
    parameters: ["*variable: Collects remaining values"],
    returns: "Assigned variables and a list",
    example: `numbers = [10, 20, 30, 40, 50]
first, *middle, last = numbers

print(first)
print(middle)
print(last)`,
    output: `10
[20, 30, 40]
50`,
    realWorld: "Separating first, middle and last records.",
    mistakes: "Using more than one starred target at the same unpacking level.",
    exercise: "Get the first item, middle items and last item from [1, 2, 3, 4].",
    quiz: {
      question: "What type of value does *middle collect?",
      options: ["List", "Tuple", "Integer"],
      answer: "List"
    }
  },

  {
    id: "list_membership",
    category: "List Operations",
    name: "Membership Operators",
    description: "Checks whether a value exists in a list using in and not in.",
    tamilDescription: "ஒரு value list-ல் இருக்கிறதா என்பதை in மற்றும் not in மூலம் பார்க்கிறது.",
    syntax: "value in list\nvalue not in list",
    parameters: ["value: Item to search", "list: Collection"],
    returns: "Boolean",
    example: `languages = ["Python", "Java", "SQL"]
print("Python" in languages)
print("C++" not in languages)`,
    output: `True
True`,
    realWorld: "Checking whether a record or category exists.",
    mistakes: "Confusing membership with index positions.",
    exercise: "Check whether 20 exists in [10, 20, 30].",
    quiz: {
      question: "What does 'Python' in ['Python', 'SQL'] return?",
      options: ["True", "False"],
      answer: "True"
    }
  },

  {
    id: "list_concatenation",
    category: "List Operations",
    name: "List Concatenation",
    description: "Combines two lists using the + operator.",
    tamilDescription: "+ operator பயன்படுத்தி இரண்டு lists-ஐ இணைக்கிறது.",
    syntax: "list1 + list2",
    parameters: ["Two lists"],
    returns: "New list",
    example: `a = [1, 2]
b = [3, 4]
result = a + b

print(result)`,
    output: `[1, 2, 3, 4]`,
    realWorld: "Combining two collections into a new list.",
    mistakes: "Assuming + modifies either original list.",
    exercise: "Combine ['A', 'B'] and ['C', 'D'].",
    quiz: {
      question: "Does list1 + list2 create a new list?",
      options: ["Yes", "No"],
      answer: "Yes"
    }
  },

  {
    id: "list_repetition",
    category: "List Operations",
    name: "List Repetition",
    description: "Repeats list contents using the * operator.",
    tamilDescription: "* operator மூலம் list உள்ளடக்கத்தை பலமுறை repeat செய்கிறது.",
    syntax: "list * number",
    parameters: ["number: Repetition count"],
    returns: "New list",
    example: `values = [1, 2]
print(values * 3)`,
    output: `[1, 2, 1, 2, 1, 2]`,
    realWorld: "Creating repeated test data.",
    mistakes: "Using repetition to create nested lists without considering shared inner references.",
    exercise: "Repeat ['A', 'B'] three times.",
    quiz: {
      question: "What does [1, 2] * 2 return?",
      options: ["[1, 2, 1, 2]", "[2, 4]", "[1, 2, 2]"],
      answer: "[1, 2, 1, 2]"
    }
  }

];

const lessonsPart12 = [

  {
    id: "tuple_count",
    category: "Tuple Methods",
    name: "count()",
    description: "Returns the number of times a value appears in a tuple.",
    tamilDescription: "ஒரு value tuple-ல் எத்தனை முறை வருகிறது என்று கணக்கிடுகிறது.",
    syntax: "tuple.count(value)",
    parameters: ["value: Item to count"],
    returns: "Integer",
    example: `numbers = (10, 20, 20, 30, 20)
print(numbers.count(20))`,
    output: `3`,
    realWorld: "Counting repeated values in fixed datasets.",
    mistakes: "Confusing count() with index().",
    exercise: "Count 5 in (5, 2, 5, 3, 5).",
    quiz: {
      question: "What does tuple.count() return?",
      options: ["Number of occurrences", "Index", "Tuple length"],
      answer: "Number of occurrences"
    }
  },

  {
    id: "tuple_index",
    category: "Tuple Methods",
    name: "index()",
    description: "Returns the index of the first occurrence of a value.",
    tamilDescription: "ஒரு value முதலில் வரும் index-ஐ return செய்கிறது.",
    syntax: "tuple.index(value, start, end)",
    parameters: ["value: Value to search", "start/end: Optional search range"],
    returns: "Integer",
    example: `items = ("Python", "SQL", "Java")
print(items.index("SQL"))`,
    output: `1`,
    realWorld: "Finding an item's position in fixed records.",
    mistakes: "Not handling ValueError when the value is absent.",
    exercise: "Find the index of 'Java' in ('Python', 'SQL', 'Java').",
    quiz: {
      question: "What does index() return?",
      options: ["Position", "Count", "New tuple"],
      answer: "Position"
    }
  },

  {
    id: "tuple_creation",
    category: "Tuple Operations",
    name: "Tuple Creation",
    description: "Creates an ordered, immutable collection.",
    tamilDescription: "வரிசைப்படுத்தப்பட்ட, மாற்ற முடியாத collection-ஐ உருவாக்குகிறது.",
    syntax: "(item1, item2, item3)",
    parameters: ["Items separated by commas"],
    returns: "Tuple",
    example: `student = ("Arun", 20, "ECE")
print(student)
print(type(student))`,
    output: `('Arun', 20, 'ECE')
<class 'tuple'>`,
    realWorld: "Storing fixed groups of related values.",
    mistakes: "Forgetting the comma when creating a one-item tuple.",
    exercise: "Create a tuple containing three programming languages.",
    quiz: {
      question: "Can a tuple be modified after creation?",
      options: ["Yes", "No"],
      answer: "No"
    }
  },

  {
    id: "tuple_single",
    category: "Tuple Operations",
    name: "Single-Item Tuple",
    description: "Creates a tuple containing exactly one item using a trailing comma.",
    tamilDescription: "ஒரே ஒரு item கொண்ட tuple உருவாக்க comma அவசியம்.",
    syntax: "(item,)",
    parameters: ["One item followed by a comma"],
    returns: "Tuple",
    example: `a = ("Python",)
b = ("Python")

print(type(a))
print(type(b))`,
    output: `<class 'tuple'>
<class 'str'>`,
    realWorld: "Representing a single value in tuple form.",
    mistakes: "Thinking parentheses alone create a tuple.",
    exercise: "Create a one-item tuple containing 100.",
    quiz: {
      question: "Which creates a single-item tuple?",
      options: ["(10)", "(10,)", "[10]"],
      answer: "(10,)"
    }
  },

  {
    id: "tuple_packing",
    category: "Tuple Operations",
    name: "Tuple Packing",
    description: "Groups multiple comma-separated values into a tuple.",
    tamilDescription: "பல values-ஐ comma மூலம் ஒரே tuple-ஆகக் குழுவாக்குகிறது.",
    syntax: "variable = value1, value2, value3",
    parameters: ["Comma-separated values"],
    returns: "Tuple",
    example: `student = "Arun", 21, "CSE"
print(student)
print(type(student))`,
    output: `('Arun', 21, 'CSE')
<class 'tuple'>`,
    realWorld: "Grouping related values together.",
    mistakes: "Assuming parentheses are always required.",
    exercise: "Pack a name, age and city into one tuple.",
    quiz: {
      question: "What creates tuple packing?",
      options: ["Comma-separated values", "Only square brackets", "Only curly braces"],
      answer: "Comma-separated values"
    }
  },

  {
    id: "tuple_unpacking",
    category: "Tuple Operations",
    name: "Tuple Unpacking",
    description: "Assigns tuple elements to separate variables.",
    tamilDescription: "Tuple values-ஐ தனித்தனி variables-க்கு assign செய்கிறது.",
    syntax: "a, b, c = tuple",
    parameters: ["Variables matching the number of values"],
    returns: "Assigned variables",
    example: `student = ("Arun", 21, "CSE")
name, age, department = student

print(name)
print(age)
print(department)`,
    output: `Arun
21
CSE`,
    realWorld: "Extracting fields from a returned record.",
    mistakes: "Using an incorrect number of variables.",
    exercise: "Unpack (10, 20, 30) into three variables.",
    quiz: {
      question: "What happens when unpacking counts do not match?",
      options: ["ValueError", "Automatic adjustment", "None"],
      answer: "ValueError"
    }
  },

  {
    id: "tuple_slicing",
    category: "Tuple Operations",
    name: "Tuple Slicing",
    description: "Extracts a portion of a tuple using indexes.",
    tamilDescription: "Index பயன்படுத்தி tuple-ல் இருந்து ஒரு பகுதியைப் பெறுகிறது.",
    syntax: "tuple[start:stop:step]",
    parameters: ["start: Starting index", "stop: Excluded ending boundary", "step: Increment"],
    returns: "New tuple",
    example: `numbers = (10, 20, 30, 40, 50)
print(numbers[1:4])
print(numbers[::-1])`,
    output: `(20, 30, 40)
(50, 40, 30, 20, 10)`,
    realWorld: "Selecting a range of fixed records.",
    mistakes: "Forgetting that the stop index is excluded.",
    exercise: "Extract (20, 30) from (10, 20, 30, 40).",
    quiz: {
      question: "Does tuple slicing return a tuple?",
      options: ["Yes", "No"],
      answer: "Yes"
    }
  },

  {
    id: "tuple_concatenation",
    category: "Tuple Operations",
    name: "Tuple Concatenation",
    description: "Combines two tuples using the + operator.",
    tamilDescription: "+ operator மூலம் இரண்டு tuples-ஐ இணைக்கிறது.",
    syntax: "tuple1 + tuple2",
    parameters: ["Two tuples"],
    returns: "New tuple",
    example: `a = (1, 2)
b = (3, 4)
print(a + b)`,
    output: `(1, 2, 3, 4)`,
    realWorld: "Combining fixed groups of values.",
    mistakes: "Trying to concatenate a tuple and a list directly.",
    exercise: "Combine ('A', 'B') and ('C', 'D').",
    quiz: {
      question: "What does (1, 2) + (3, 4) return?",
      options: ["(1, 2, 3, 4)", "(4, 6)", "(1, 2)"],
      answer: "(1, 2, 3, 4)"
    }
  },

  {
    id: "tuple_repetition",
    category: "Tuple Operations",
    name: "Tuple Repetition",
    description: "Repeats tuple items using the * operator.",
    tamilDescription: "* operator மூலம் tuple values-ஐ repeat செய்கிறது.",
    syntax: "tuple * number",
    parameters: ["number: Repetition count"],
    returns: "New tuple",
    example: `values = ("Python", "SQL")
print(values * 2)`,
    output: `('Python', 'SQL', 'Python', 'SQL')`,
    realWorld: "Generating repeated test values.",
    mistakes: "Thinking repetition changes the original tuple.",
    exercise: "Repeat (1, 2) three times.",
    quiz: {
      question: "What does (1, 2) * 2 return?",
      options: ["(1, 2, 1, 2)", "(2, 4)", "(1, 2)"],
      answer: "(1, 2, 1, 2)"
    }
  },

  {
    id: "tuple_membership",
    category: "Tuple Operations",
    name: "Tuple Membership",
    description: "Checks whether an item exists using in and not in.",
    tamilDescription: "ஒரு value tuple-ல் இருக்கிறதா என்று in மற்றும் not in மூலம் பார்க்கிறது.",
    syntax: "value in tuple\nvalue not in tuple",
    parameters: ["value: Item to search"],
    returns: "Boolean",
    example: `languages = ("Python", "SQL", "Java")
print("Python" in languages)
print("C++" not in languages)`,
    output: `True
True`,
    realWorld: "Checking whether a fixed value is available.",
    mistakes: "Confusing membership checks with index searches.",
    exercise: "Check whether 20 exists in (10, 20, 30).",
    quiz: {
      question: "What does 20 in (10, 20, 30) return?",
      options: ["True", "False"],
      answer: "True"
    }
  }

];

const lessonsPart13 = [

  {
    id: "dict_get",
    category: "Dictionary Methods",
    name: "get()",
    description: "Returns the value for a key, or a default value if the key is missing.",
    tamilDescription: "ஒரு key-க்கான value-ஐ தருகிறது. Key இல்லையென்றால் default value தரலாம்.",
    syntax: "dict.get(key, default=None)",
    parameters: ["key: Key to search", "default: Optional fallback value"],
    returns: "Value or default",
    example: `student = {"name": "Arun", "age": 21}
print(student.get("name"))
print(student.get("city", "Not Found"))`,
    output: `Arun
Not Found`,
    realWorld: "Safely reading optional fields from records.",
    mistakes: "Confusing get() with direct indexing.",
    exercise: "Get the 'age' value from {'age': 20}.",
    quiz: {
      question: "What does get() return for a missing key without a default?",
      options: ["None", "0", "KeyError"],
      answer: "None"
    }
  },

  {
    id: "dict_keys",
    category: "Dictionary Methods",
    name: "keys()",
    description: "Returns a view of all dictionary keys.",
    tamilDescription: "Dictionary-ல் உள்ள அனைத்து keys-ஐயும் view object-ஆக தருகிறது.",
    syntax: "dict.keys()",
    parameters: ["No parameters"],
    returns: "Dictionary view",
    example: `student = {"name": "Arun", "age": 21}
print(student.keys())`,
    output: `dict_keys(['name', 'age'])`,
    realWorld: "Inspecting available fields in a record.",
    mistakes: "Assuming keys() returns a regular list.",
    exercise: "Print all keys from {'city': 'Chennai', 'pin': 600001}.",
    quiz: {
      question: "What does keys() return?",
      options: ["Dictionary view", "Only values", "Tuple"],
      answer: "Dictionary view"
    }
  },

  {
    id: "dict_values",
    category: "Dictionary Methods",
    name: "values()",
    description: "Returns a view of all dictionary values.",
    tamilDescription: "Dictionary-ல் உள்ள அனைத்து values-ஐயும் view object-ஆக தருகிறது.",
    syntax: "dict.values()",
    parameters: ["No parameters"],
    returns: "Dictionary view",
    example: `marks = {"Math": 90, "Science": 85}
print(marks.values())`,
    output: `dict_values([90, 85])`,
    realWorld: "Reading all field values for analysis.",
    mistakes: "Assuming values() returns a list directly.",
    exercise: "Print all values from {'A': 10, 'B': 20}.",
    quiz: {
      question: "Which method returns dictionary values?",
      options: ["keys()", "values()", "items()"],
      answer: "values()"
    }
  },

  {
    id: "dict_items",
    category: "Dictionary Methods",
    name: "items()",
    description: "Returns a view of key-value pairs.",
    tamilDescription: "Dictionary-ல் உள்ள key-value pairs-ஐ view object-ஆக தருகிறது.",
    syntax: "dict.items()",
    parameters: ["No parameters"],
    returns: "Dictionary view",
    example: `student = {"name": "Arun", "age": 21}
print(student.items())`,
    output: `dict_items([('name', 'Arun'), ('age', 21)])`,
    realWorld: "Iterating through complete records.",
    mistakes: "Expecting a dictionary instead of key-value pairs.",
    exercise: "Print all key-value pairs from {'city': 'Chennai'}.",
    quiz: {
      question: "What does items() provide?",
      options: ["Keys only", "Values only", "Key-value pairs"],
      answer: "Key-value pairs"
    }
  },

  {
    id: "dict_update",
    category: "Dictionary Methods",
    name: "update()",
    description: "Updates a dictionary with key-value pairs from another mapping or iterable.",
    tamilDescription: "மற்றொரு dictionary அல்லது key-value pairs மூலம் dictionary-ஐ update செய்கிறது.",
    syntax: "dict.update(other)",
    parameters: ["other: Mapping or iterable of key-value pairs"],
    returns: "None",
    example: `student = {"name": "Arun"}
student.update({"age": 21})
print(student)`,
    output: `{'name': 'Arun', 'age': 21}`,
    realWorld: "Updating records with new fields.",
    mistakes: "Expecting update() to return the updated dictionary.",
    exercise: "Add 'city': 'Chennai' to {'name': 'Ravi'}.",
    quiz: {
      question: "What does update() return?",
      options: ["Updated dictionary", "None", "New tuple"],
      answer: "None"
    }
  },

  {
    id: "dict_pop",
    category: "Dictionary Methods",
    name: "pop()",
    description: "Removes a specified key and returns its value.",
    tamilDescription: "குறிப்பிட்ட key-ஐ நீக்கி அதற்கான value-ஐ return செய்கிறது.",
    syntax: "dict.pop(key, default)",
    parameters: ["key: Key to remove", "default: Optional fallback for missing key"],
    returns: "Removed value or default",
    example: `student = {"name": "Arun", "age": 21}
age = student.pop("age")
print(age)
print(student)`,
    output: `21
{'name': 'Arun'}`,
    realWorld: "Removing and retrieving a field from a record.",
    mistakes: "Forgetting that a missing key without a default raises KeyError.",
    exercise: "Remove 'city' from {'city': 'Chennai', 'pin': 600001}.",
    quiz: {
      question: "What does pop() return?",
      options: ["Removed value", "Removed key", "None always"],
      answer: "Removed value"
    }
  },

  {
    id: "dict_popitem",
    category: "Dictionary Methods",
    name: "popitem()",
    description: "Removes and returns the last inserted key-value pair.",
    tamilDescription: "கடைசியாக சேர்க்கப்பட்ட key-value pair-ஐ நீக்கி return செய்கிறது.",
    syntax: "dict.popitem()",
    parameters: ["No parameters"],
    returns: "Tuple containing key and value",
    example: `data = {"A": 10, "B": 20}
item = data.popitem()
print(item)
print(data)`,
    output: `('B', 20)
{'A': 10}`,
    realWorld: "Removing the most recently added field.",
    mistakes: "Assuming it removes a random item.",
    exercise: "Use popitem() on {'x': 1, 'y': 2}.",
    quiz: {
      question: "Which pair does popitem() remove in modern Python?",
      options: ["First inserted", "Last inserted", "Random pair"],
      answer: "Last inserted"
    }
  },

  {
    id: "dict_setdefault",
    category: "Dictionary Methods",
    name: "setdefault()",
    description: "Returns a key's value; inserts the default if the key is missing.",
    tamilDescription: "Key இருந்தால் அதன் value-ஐ தருகிறது; இல்லையென்றால் default value-ஐ சேர்க்கிறது.",
    syntax: "dict.setdefault(key, default=None)",
    parameters: ["key: Key to check", "default: Value to insert if missing"],
    returns: "Existing or inserted value",
    example: `student = {"name": "Arun"}
result = student.setdefault("age", 21)
print(result)
print(student)`,
    output: `21
{'name': 'Arun', 'age': 21}`,
    realWorld: "Creating default fields in grouped records.",
    mistakes: "Thinking setdefault() always overwrites existing values.",
    exercise: "Add a default score of 0 if 'score' is missing.",
    quiz: {
      question: "Does setdefault() replace an existing value?",
      options: ["Yes", "No"],
      answer: "No"
    }
  },

  {
    id: "dict_copy",
    category: "Dictionary Methods",
    name: "copy()",
    description: "Creates a shallow copy of a dictionary.",
    tamilDescription: "Dictionary-ன் shallow copy-ஐ உருவாக்குகிறது.",
    syntax: "dict.copy()",
    parameters: ["No parameters"],
    returns: "New dictionary",
    example: `original = {"name": "Arun"}
duplicate = original.copy()
duplicate["age"] = 21

print(original)
print(duplicate)`,
    output: `{'name': 'Arun'}
{'name': 'Arun', 'age': 21}`,
    realWorld: "Creating a separate dictionary before updating records.",
    mistakes: "Assuming nested objects are deeply copied.",
    exercise: "Copy {'A': 1} and add 'B': 2 to the copy.",
    quiz: {
      question: "What type of copy does copy() create?",
      options: ["Shallow copy", "Deep copy", "No copy"],
      answer: "Shallow copy"
    }
  },

  {
    id: "dict_clear",
    category: "Dictionary Methods",
    name: "clear()",
    description: "Removes all key-value pairs from a dictionary.",
    tamilDescription: "Dictionary-ல் உள்ள அனைத்து key-value pairs-ஐயும் நீக்குகிறது.",
    syntax: "dict.clear()",
    parameters: ["No parameters"],
    returns: "None",
    example: `data = {"A": 10, "B": 20}
data.clear()
print(data)`,
    output: `{}`,
    realWorld: "Resetting a temporary dictionary.",
    mistakes: "Thinking clear() deletes the variable itself.",
    exercise: "Clear {'name': 'Ravi', 'age': 20}.",
    quiz: {
      question: "What remains after clear()?",
      options: ["Empty dictionary", "First key", "None"],
      answer: "Empty dictionary"
    }
  },

  {
    id: "dict_fromkeys",
    category: "Dictionary Methods",
    name: "fromkeys()",
    description: "Creates a new dictionary from an iterable of keys and one shared value.",
    tamilDescription: "கொடுக்கப்பட்ட keys-ஐ வைத்து புதிய dictionary உருவாக்குகிறது.",
    syntax: "dict.fromkeys(iterable, value=None)",
    parameters: ["iterable: Keys", "value: Optional value assigned to every key"],
    returns: "New dictionary",
    example: `keys = ["A", "B", "C"]
result = dict.fromkeys(keys, 0)
print(result)`,
    output: `{'A': 0, 'B': 0, 'C': 0}`,
    realWorld: "Initializing fields with a common default.",
    mistakes: "Using a mutable default value without understanding that it is shared.",
    exercise: "Create a dictionary with keys ['x', 'y'] and default value 0.",
    quiz: {
      question: "Does fromkeys() create a new dictionary?",
      options: ["Yes", "No"],
      answer: "Yes"
    }
  }

];

/*
IMPORTANT:
Keep your original lessons, lessonsPart2 ... lessonsPart13
arrays above this code.
*/

// ========================================
// COMBINE ALL LESSONS
// ========================================

const allLessons = [
    ...lessons,
    ...lessonsPart2,
    ...lessonsPart3,
    ...lessonsPart4,
    ...lessonsPart5,
    ...lessonsPart6,
    ...lessonsPart7,
    ...lessonsPart8,
    ...lessonsPart9,
    ...lessonsPart10,
    ...lessonsPart11,
    ...lessonsPart12,
    ...lessonsPart13
];

// ========================================
// ELEMENTS
// ========================================

const $ = id => document.getElementById(id);

const categoryMenu = $("categoryMenu");
const lessonContent = $("lessonContent");
const searchInput = $("search");

let currentLesson = 0;
let currentTab = "learn";
let currentLanguage = localStorage.getItem("language") || "en";

let completedLessons = new Set(
    JSON.parse(localStorage.getItem("completedLessons") || "[]")
);

// ========================================
// TEXT TRANSLATIONS
// ========================================

const translations = {
    en: {
        search: "Search lessons...",
        course: "Python Course",
        welcome: "Welcome to Python Learning",
        select: "Select a lesson from the left menu to begin.",
        learn: "Learn",
        examples: "Examples",
        practice: "Practice Game",
        previous: "← Previous",
        next: "Next Lesson →",
        completed: "✓ Mark Completed",
        total: "Total lessons",
        done: "Completed",
        progress: "Your progress",
        explanation: "Explanation",
        tamilExplanation: "Tamil Explanation",
        syntax: "Syntax",
        parameters: "Parameters",
        returns: "Return Type",
        realWorld: "Real World Usage",
        mistakes: "Common Mistakes",
        exercise: "Exercise",
        output: "Expected Output",
        correct: "Correct Answer! ✓",
        wrong: "Try Again!",
        noQuiz: "No quiz available.",

    },

    ta: {
        search: "பாடங்களைத் தேடுங்கள்...",
        course: "பைதான் பாடநெறி",
        welcome: "பைதான் கற்றலுக்கு வரவேற்கிறோம்",
        select: "தொடங்க இடதுபுறத்தில் ஒரு பாடத்தைத் தேர்ந்தெடுக்கவும்.",
        learn: "கற்றல்",
        examples: "உதாரணங்கள்",
        practice: "பயிற்சி விளையாட்டு",
        previous: "← முந்தைய பாடம்",
        next: "அடுத்த பாடம் →",
        completed: "✓ முடித்ததாகக் குறிக்கவும்",
        total: "மொத்த பாடங்கள்",
        done: "முடிக்கப்பட்டவை",
        progress: "உங்கள் முன்னேற்றம்",
        explanation: "விளக்கம்",
        tamilExplanation: "தமிழ் விளக்கம்",
        syntax: "Syntax",
        parameters: "Parameters",
        returns: "Return Type",
        realWorld: "நிஜ வாழ்க்கை பயன்பாடு",
        mistakes: "பொதுவான தவறுகள்",
        exercise: "பயிற்சி",
        output: "எதிர்பார்க்கப்படும் வெளியீடு",
        correct: "சரியான பதில்! ✓",
        wrong: "மீண்டும் முயற்சி செய்யுங்கள்!",
        noQuiz: "Quiz இல்லை.",

    }
};

function t(key) {
    return translations[currentLanguage][key] || key;
}

// ========================================
// SAFE HTML
// ========================================

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// ========================================
// LANGUAGE SWITCH
// ========================================

function applyLanguage() {

    document.documentElement.lang = currentLanguage;

    $("languageToggle").textContent =
        currentLanguage === "en" ? "EN / தமிழ்" : "தமிழ் / EN";

    if (searchInput) {
        searchInput.placeholder = t("search");
    }

    const buttons = document.querySelectorAll(".tab");

    buttons.forEach(button => {
        const tab = button.dataset.tab;

        if (tab === "learn") button.textContent = "▤ " + t("learn");
        if (tab === "example") button.textContent = "⌘ " + t("examples");
        if (tab === "game") button.textContent = "✧ " + t("practice");
    });

    $("previousBtn").textContent = t("previous");
    $("nextBtn").textContent = t("next");
    $("completeBtn").textContent = t("completed");

    updateWebsite();
}

$("languageToggle").addEventListener("click", () => {

    currentLanguage = currentLanguage === "en" ? "ta" : "en";

    localStorage.setItem("language", currentLanguage);

    applyLanguage();

});

// ========================================
// LOAD LESSON CATEGORIES
// ========================================

function loadCategories(filter = "") {

    categoryMenu.innerHTML = "";

    const categories = [...new Set(
        allLessons.map(lesson => lesson.category)
    )];

    categories.forEach(category => {

        const filtered = allLessons
            .map((lesson, index) => ({ lesson, index }))
            .filter(item =>
                item.lesson.category === category &&
                (
                    item.lesson.name.toLowerCase().includes(filter) ||
                    category.toLowerCase().includes(filter)
                )
            );

        if (!filtered.length) return;

        const heading = document.createElement("h4");

        heading.textContent = category;

        categoryMenu.appendChild(heading);

        filtered.forEach(({ lesson, index }) => {

            const button = document.createElement("button");

            button.textContent =
                (completedLessons.has(index) ? "✓ " : "") + lesson.name;

            button.className = "lesson-menu-item";

            if (index === currentLesson) {
                button.classList.add("active");
            }

            button.addEventListener("click", () => {

                currentLesson = index;
                currentTab = "learn";

                updateWebsite();

            });

            categoryMenu.appendChild(button);

        });

    });

}

// ========================================
// DISPLAY LESSON
// ========================================

function showLesson() {

    const lesson = allLessons[currentLesson];

    if (!lesson) return;

    $("lessonTitle").textContent = lesson.name;
    $("lessonCategory").textContent = lesson.category;

    $("lessonNumber").textContent =
        "LESSON " + String(currentLesson + 1).padStart(2, "0");

    if (currentTab === "learn") {

        lessonContent.innerHTML = `

            <h3>${escapeHTML(lesson.name)}</h3>

            <h4>${t("explanation")}</h4>

            <p>${escapeHTML(lesson.description || "")}</p>

            <h4>${t("tamilExplanation")}</h4>

            <p>${escapeHTML(lesson.tamilDescription || "")}</p>

            <h4>${t("syntax")}</h4>

            <pre><code>${escapeHTML(lesson.syntax || "")}</code></pre>

            <h4>${t("parameters")}</h4>

            <ul>
                ${(lesson.parameters || []).map(parameter =>
                    `<li>${escapeHTML(parameter)}</li>`
                ).join("")}
            </ul>

            <h4>${t("returns")}</h4>

            <p>${escapeHTML(lesson.returns || "")}</p>

            <h4>${t("realWorld")}</h4>

            <p>${escapeHTML(lesson.realWorld || "")}</p>

            <h4>${t("mistakes")}</h4>

            <p>${escapeHTML(lesson.mistakes || "")}</p>

            <h4>${t("exercise")}</h4>

            <p>${escapeHTML(lesson.exercise || "")}</p>

        `;

    }

    else if (currentTab === "example") {

        lessonContent.innerHTML = `

            <h3>${escapeHTML(lesson.name)} - ${t("examples")}</h3>

            <h4>Python Code</h4>

            <pre><code>${escapeHTML(lesson.example || "")}</code></pre>

            <h4>${t("output")}</h4>

            <pre><code>${escapeHTML(lesson.output || "")}</code></pre>

        `;

    }

    else if (currentTab === "game") {

        showPracticeGame(lesson);

    }

    updateProgress();
    updateNavigation();

}

// ========================================
// PRACTICE QUIZ
// ========================================

function showPracticeGame(lesson) {

    if (!lesson.quiz) {

        lessonContent.textContent = t("noQuiz");

        return;
    }

    const quiz = lesson.quiz;

    lessonContent.innerHTML = `

        <h3>${t("practice")}</h3>

        <h4>${escapeHTML(quiz.question)}</h4>

        <div id="quizOptions"></div>

        <p id="quizResult"></p>

    `;

    const options = $("quizOptions");

    quiz.options.forEach(option => {

        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {

            const result = $("quizResult");

            if (option === quiz.answer) {

                result.textContent = t("correct");
                result.style.color = "#19a875";

            } else {

                result.textContent = t("wrong");
                result.style.color = "#e05252";

            }

        });

        options.appendChild(button);

    });

}

// ========================================
// TAB NAVIGATION
// ========================================

document.querySelectorAll(".tab").forEach(tab => {

    tab.addEventListener("click", () => {

        document.querySelectorAll(".tab").forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        currentTab = tab.dataset.tab;

        showLesson();

    });

});

// ========================================
// PREVIOUS LESSON
// ========================================

$("previousBtn").addEventListener("click", () => {

    if (currentLesson > 0) {

        currentLesson--;
        currentTab = "learn";

        updateWebsite();

    }

});

// ========================================
// NEXT LESSON
// ========================================

$("nextBtn").addEventListener("click", () => {

    if (currentLesson < allLessons.length - 1) {

        currentLesson++;
        currentTab = "learn";

        updateWebsite();

    }

});

// ========================================
// COMPLETE LESSON
// ========================================

$("completeBtn").addEventListener("click", () => {

    completedLessons.add(currentLesson);

    localStorage.setItem(
        "completedLessons",
        JSON.stringify([...completedLessons])
    );

    updateWebsite();

});

// ========================================
// PROGRESS TRACKING
// ========================================

function updateProgress() {

    const total = allLessons.length;
    const completed = completedLessons.size;

    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    $("totalStat").textContent = total;
    $("completedStat").textContent = completed;
    $("progressText").textContent = percentage + "%";

    $("progressBar").style.width = percentage + "%";

}

// ========================================
// NAVIGATION STATES
// ========================================

function updateNavigation() {

    $("previousBtn").disabled = currentLesson === 0;

    $("nextBtn").disabled =
        currentLesson === allLessons.length - 1;

}

// ========================================
// SEARCH
// ========================================

searchInput.addEventListener("input", event => {

    const searchValue = event.target.value.trim().toLowerCase();

    loadCategories(searchValue);

});

// ========================================
// UPDATE WEBSITE
// ========================================

function updateWebsite() {

    loadCategories(
        searchInput.value.trim().toLowerCase()
    );

    showLesson();

}

// ========================================
// START WEBSITE
// ========================================

if (allLessons.length > 0) {

    applyLanguage();

    updateWebsite();

    console.log("Python Learning Website Started!");
    console.log("Total Lessons:", allLessons.length);

} else {

    console.error("No lessons found!");

}
// Dark Mode / White Mode Toggle
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        const isDark = document.body.classList.contains("dark");

        themeToggle.querySelector(".toggle-icon").textContent =
            isDark ? "☀" : "☾";

        themeToggle.querySelector(".toggle-label").textContent =
            isDark ? "White mode" : "Dark mode";

        themeToggle.setAttribute("aria-pressed", isDark);
    });
}