import type { InteractiveLesson } from './detailedLessons';

const lesson = (
  title: string, goal: string, explanation: string, example: string, code: string,
  challenge: string, expected: string, question: string, choices: string[], answer: number, rationale: string
): InteractiveLesson => ({ title, goal, explanation, example, code, challenge, expected, question, choices, answer, rationale });

export const pythonModuleLessons: Record<string, InteractiveLesson[]> = {
  'Python setup, syntax and data types': [
    lesson('Write and run a first Python program','Create a small script, run it, and explain how Python evaluates statements.','Python executes statements in order. A string literal represents text, print() sends a readable representation to standard output, and indentation becomes meaningful when a statement opens a block. Keep the first program deterministic so its output is easy to verify.','A greeting script can combine a fixed message with a value stored in a variable.','message = "Welcome to NuraSkills"
learner = "Python engineer"
print(f"{message}, {learner}!")','Create a script that prints a three-line welcome, stores the learner role in a variable, and uses an f-string to include that value. Run it twice and compare the output.','A runnable .py file with the exact expected output and no unexplained state.','What does print() do in a simple Python script?',['It displays a value in the program output','It permanently stores a value in a file','It converts every value to an integer','It defines a new function'],0,'print() writes a representation of its arguments to the output stream; it does not persist data.'),
    lesson('Choose and convert Python data types','Distinguish strings, integers, floats and booleans, then convert input deliberately.','A value has a type that determines which operations make sense. input() returns text even when the learner types digits, so numeric calculations require explicit conversion. Validate before converting when input may be malformed.','A bill calculator reads a price as text, converts it to float, and computes a percentage-based tip.','raw_price = input("Bill amount: ")
try:
    price = float(raw_price)
except ValueError:
    print("Enter a valid number")
else:
    print(f"Total: {price * 1.10:.2f}")','Extend the calculator to reject negative amounts and display a clear message for invalid text. Include one valid, one negative and one non-numeric test.','The program accepts valid non-negative numeric input and handles both invalid cases without crashing.','Why should input() be converted before arithmetic?',['input() always returns a string','input() returns a boolean','Python cannot add numbers','float() saves the value permanently'],0,'input() returns str; conversion is required before numeric arithmetic.'),
  ],
  'Control flow and functions': [
    lesson('Make decisions with boolean expressions','Combine comparisons and logical operators to express a clear business rule.','A conditional branch runs when its expression evaluates to a truthy value. Comparisons produce booleans, and and/or/not combine conditions. Parenthesize compound rules when that improves readability; order branches from specific cases to broader cases.','An access rule might allow a request only when the account is active and the user has the required role.','active = True
role = "editor"
if active and role in {"admin", "editor"}:
    print("Write access granted")
else:
    print("Read-only access")','Write an eligibility function that checks age, account status and a required permission. Add tests for each rejected condition and one accepted case.','A function with explicit conditions and test cases covering every branch.','What does the expression active and permitted require?',['Both operands to be truthy','At least one operand to be truthy','The first operand to be a string','Neither operand to be evaluated'],0,'The and operator is true only when both operands are truthy.'),
    lesson('Design a function with inputs and a return value','Separate a reusable calculation from input/output and verify its contract.','A function should have a clear responsibility, explicit parameters and a useful return value. Returning a result lets callers test, combine and reuse the behavior; printing inside the calculation couples it to one interface.','A tax calculator accepts a subtotal and rate and returns the calculated total.','def total_with_tax(subtotal: float, rate: float) -> float:
    if subtotal < 0 or rate < 0:
        raise ValueError("values must be non-negative")
    return subtotal * (1 + rate)

print(total_with_tax(80, 0.05))','Add tests for zero, ordinary values and negative input. Keep the calculation independent from input() and print().','A pure calculation function with documented inputs, returned output and boundary tests.','Why return a value instead of printing inside a reusable calculation?',['Callers can reuse and test the result','Printing automatically validates input','Return values make functions asynchronous','A print statement changes the function name'],0,'Returning data keeps computation separate from presentation and makes it composable.'),
  ],
  'Collections and comprehensions': [
    lesson('Model records with dictionaries and lists','Choose data structures that make records easy to update, search and validate.','A dictionary associates keys with values, while a list preserves an ordered collection. A list of dictionaries is a useful in-memory representation for repeated records. Validate required keys and avoid assuming that every lookup succeeds.','A contact book can store each contact as a dictionary and keep the contacts in a list.','contacts = [
    {"name": "Asha", "email": "asha@example.test"},
    {"name": "Ravi", "email": "ravi@example.test"},
]
for contact in contacts:
    print(contact["name"], contact.get("email", "missing"))','Add a function that finds a contact by name, updates its email, and reports when the contact does not exist.','A list-backed contact collection with predictable lookup and update behavior.','Which structure is most suitable for looking up a contact field by its name?',['A dictionary','A float','A boolean','A range object'],0,'A dictionary maps keys such as name or email to their corresponding values.'),
    lesson('Transform collections with comprehensions','Build a new collection from existing data using an expression and an optional filter.','A comprehension expresses a transformation close to the data source. The expression determines each output item; the for clause iterates; an optional if clause filters. Use a regular loop when the transformation has several side effects or complex branching.','A report can select only completed orders and calculate their totals.','orders = [
    {"id": 1, "total": 40, "status": "paid"},
    {"id": 2, "total": 15, "status": "pending"},
    {"id": 3, "total": 70, "status": "paid"},
]
paid_totals = [order["total"] for order in orders if order["status"] == "paid"]
print(paid_totals)','Create a comprehension that normalizes non-empty usernames to lowercase, then another that selects usernames longer than five characters.','Two readable comprehensions with correct filtering and no mutation of the source list.','In a list comprehension, what does the if clause do?',['It filters which source items produce output','It changes the source list in place','It declares a new function','It sorts the result automatically'],0,'The if clause excludes items that do not satisfy its condition.'),
  ],
  'Modules, packages and virtual environments': [
    lesson('Create a small reusable Python package','Separate reusable code from the script that runs the application.','A module is a Python file that can be imported. A package groups related modules under a directory. Keep imports explicit and avoid running application work at import time; place the entry point behind the __main__ guard.','A package can expose a pricing function while a separate main module handles command-line interaction.','# pricing.py
def subtotal(prices):
    return sum(prices)

# main.py
from pricing import subtotal

if __name__ == "__main__":
    print(subtotal([12.5, 7.5]))','Split a small calculator into a calculation module and an entry-point module. Run the entry point and import the calculation from a separate test script.','Two modules with a clear import boundary and no unintended execution during import.','Why use an if __name__ == "__main__" guard?',['To keep entry-point code from running on import','To encrypt the module','To install third-party packages','To make every function private'],0,'The guard distinguishes direct execution from importing the module elsewhere.'),
  ],
  'Files, exceptions and context managers': [
    lesson('Read and write files safely','Persist application data while handling missing files and invalid content.','File operations interact with external state and can fail. The with statement ensures a file is closed when its block exits. Choose an explicit encoding, handle expected exceptions, and validate parsed data before trusting it.','A small application can store settings as JSON and use a default when the file has not yet been created.','import json
from pathlib import Path

path = Path("settings.json")
settings = {"theme": "light"}
path.write_text(json.dumps(settings, indent=2), encoding="utf-8")
loaded = json.loads(path.read_text(encoding="utf-8"))
print(loaded["theme"])','Write a JSON contact file, load it on the next run, and handle a missing or malformed file with a safe recovery message.','A repeatable persistence workflow with explicit encoding and clear error handling.','What guarantee does the with statement provide for a file object?',['The context manager closes it when the block exits','The file is automatically encrypted','The file can never be missing','All file contents are validated'],0,'The file context manager releases the resource when the block completes, including exceptional exits.'),
  ],
  'Object-oriented programming': [
    lesson('Model a domain object with a class','Define state and behavior together while keeping object responsibilities focused.','A class describes the structure and behavior of its instances. __init__ initializes instance state, and self refers to the current instance. Methods should preserve valid state and expose operations that make sense for the domain.','A bank account can own its balance and provide deposit and withdrawal operations.','class BankAccount:
    def __init__(self, owner: str, opening_balance: float = 0):
        if opening_balance < 0:
            raise ValueError("opening balance cannot be negative")
        self.owner = owner
        self.balance = opening_balance

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self.balance += amount','Add a withdrawal method that rejects non-positive amounts and withdrawals larger than the balance. Test valid and invalid operations.','An account object that preserves balance invariants across its public methods.','What does self refer to inside an instance method?',['The current instance','The parent class only','The Python interpreter','The module filename'],0,'self is the conventional reference to the instance receiving the method call.'),
  ],
  'Iterators, generators and decorators': [
    lesson('Build a lazy data pipeline with a generator','Process a sequence incrementally without constructing every intermediate result.','An iterator yields one item at a time. A generator function uses yield and suspends its state between values. Lazy processing can reduce memory use for large inputs, but a generator is typically consumed as it is iterated.','A log-processing pipeline can yield only warning lines from a file rather than loading every line into a second list.','def warning_lines(lines):
    for line in lines:
        if "WARNING" in line:
            yield line

sample = ["INFO ready", "WARNING disk high", "INFO done"]
for item in warning_lines(sample):
    print(item)','Write a generator that yields normalized, non-empty records from an input stream and demonstrate that it can be consumed once.','A generator that emits only valid records and does not build a duplicate collection.','What is the main property of a generator?',['It yields values lazily as they are requested','It always stores every result in memory','It can only return integers','It automatically runs in parallel'],0,'Generators suspend and resume execution, producing values on demand.'),
  ],
  'Type hints and code quality': [
    lesson('Make function contracts clearer with type hints','Annotate parameters and return values to communicate intended data shapes.','Type hints document expected interfaces and allow static analysis tools to detect many mismatches before runtime. They do not automatically validate input at runtime, so external data still needs validation.','A parsing function can declare that it accepts text and returns an integer, while still handling invalid strings explicitly.','def parse_quantity(raw: str) -> int:
    value = int(raw)
    if value < 0:
        raise ValueError("quantity cannot be negative")
    return value','Add type annotations to a small inventory module and correct one deliberately mismatched call. Explain which checks happen statically and which happen at runtime.','Consistent annotations and explicit runtime validation at untrusted boundaries.','Do Python type hints enforce types automatically at runtime?',['No; they primarily describe intent for tools and readers','Yes; every assignment is checked by Python','Only when a variable is global','Only for strings'],0,'Python does not enforce annotations automatically; runtime validation must be implemented separately.'),
  ],
  'Testing and debugging': [
    lesson('Test behavior at normal and boundary conditions','Turn expected behavior into repeatable checks that catch regressions.','A test should arrange inputs, execute one behavior and assert an observable result. Include typical cases, boundaries and invalid inputs. A focused test name explains the behavior being protected.','A discount function should be tested with no discount, a valid discount and an invalid percentage.','def discount(price: float, percent: float) -> float:
    if price < 0 or not 0 <= percent <= 100:
        raise ValueError("invalid price or percentage")
    return price * (1 - percent / 100)

assert discount(100, 0) == 100
assert discount(100, 20) == 80','Write tests for zero price, a 100 percent discount, a typical discount and an out-of-range percentage.','A small test suite that verifies normal behavior and rejects invalid inputs.','What makes a useful unit test?',['It checks one behavior with a clear expected result','It depends on a production database','It tests only the happy path','It changes the code before asserting'],0,'A focused unit test isolates behavior and makes failures easy to diagnose.'),
  ],
  'HTTP, APIs and data formats': [
    lesson('Call an HTTP API and validate its response','Treat a remote API response as external data with status, structure and failure modes.','An HTTP request can fail at the network layer or return an unsuccessful status. Check the status before trusting the body, set a timeout, and validate the fields your application needs. Do not assume remote JSON always matches expectations.','A client can request a public status endpoint and extract a known field only after confirming the response is successful.','import json
from urllib.request import urlopen

# Example uses a local fixture to keep the lesson deterministic.
response_body = {"status": "ok", "version": "1.0"}
encoded = json.dumps(response_body)
parsed = json.loads(encoded)
if parsed.get("status") != "ok":
    raise ValueError("service is not ready")
print(parsed["version"])','Design a small API client wrapper that takes a response-like object, checks its status and validates a required JSON field. Test missing and malformed fields.','A client boundary that distinguishes transport/status failures from invalid payloads.','Why should an API client validate fields after parsing JSON?',['Remote data can be missing or have an unexpected shape','JSON parsing guarantees the business schema','HTTP responses are always successful','Validation makes network timeouts impossible'],0,'Parsing confirms valid JSON syntax, not that the payload matches the application contract.'),
  ],
  'Databases and persistence': [
    lesson('Use parameterized SQL for safe data access','Persist structured records and keep user input separate from SQL syntax.','A relational database stores records in tables with defined columns and constraints. Parameterized queries bind values separately from SQL text, preventing user input from being interpreted as executable SQL. Transactions group related changes into a unit of work.','An inventory lookup should bind a product identifier as a parameter rather than concatenate it into a query string.','query = "SELECT sku, quantity FROM inventory WHERE sku = ?"
params = ("SKU-104",)
print(query, params)','Write a repository method that looks up a record using a parameterized query and handles the not-found case explicitly.','A data-access method with bound parameters and a predictable missing-record result.','Why use query parameters instead of string concatenation?',['Values remain separate from SQL syntax','Queries become impossible to test','The database skips authorization','Parameters automatically encrypt the database'],0,'Binding parameters prevents values from changing the structure of the SQL statement.'),
  ],
  'Concurrency and async programming': [
    lesson('Choose asynchronous I/O for waiting-heavy work','Understand when async code helps and when ordinary synchronous code is simpler.','Asynchronous functions pause at await while an operation is waiting, allowing an event loop to run other tasks. This is useful for many concurrent I/O operations, not for making CPU-heavy Python code automatically faster.','A service checking several independent endpoints can schedule their I/O tasks and await their results together.','import asyncio

async def fetch_label(label):
    await asyncio.sleep(0.01)
    return f"ready:{label}"

async def main():
    results = await asyncio.gather(fetch_label("api"), fetch_label("worker"))
    print(results)

asyncio.run(main())','Create two async tasks that simulate independent I/O waits, gather their results, and explain why this does not speed up CPU-bound computation.','A runnable async example with correct await usage and an accurate explanation of its limits.','What kind of workload most commonly benefits from asyncio?',['Many operations waiting on I/O','A single CPU-bound matrix calculation','A tight loop with no waiting','A synchronous file copy that blocks the event loop'],0,'Asyncio is designed to coordinate concurrent I/O while tasks are waiting.'),
  ],
  'Packaging and deployment': [
    lesson('Prepare a Python application for repeatable delivery','Record dependencies, define an entry point and make startup reproducible.','A deployable Python project needs a predictable dependency declaration, configuration supplied outside source code, a clear start command and a basic health check. Pin or constrain dependencies deliberately and document how to recreate the environment.','A small service should start from a clean environment using a documented command and read its port from configuration.','# Example deployment configuration pattern
import os

port = int(os.getenv("PORT", "8000"))
service_name = os.getenv("SERVICE_NAME", "nura-python-service")
print(f"Starting {service_name} on port {port}")','Write a deployment README with setup, dependency installation, configuration variables, start command and health-check procedure.','A new contributor can reproduce the environment and start the service using only the documented instructions.','Which item is essential for a repeatable deployment?',['A documented dependency and startup contract','A developer-specific absolute file path','A secret committed in source control','An undocumented manual setup step'],0,'A repeatable deployment requires explicit dependencies and a reproducible startup procedure.'),
  ],
  'Capstone: practical Python application': [
    lesson('Turn a project brief into a testable Python application','Break a multi-step application into requirements, components, tests and a delivery plan.','A capstone should solve a defined problem rather than merely demonstrate syntax. Translate the brief into user stories and acceptance criteria, choose data structures, separate domain logic from input/output, and validate important failure paths.','An expense tracker can separate transaction modeling, calculations, persistence and the command-line interface.','from dataclasses import dataclass

@dataclass
class Expense:
    description: str
    amount: float

    def __post_init__(self):
        if not self.description.strip() or self.amount <= 0:
            raise ValueError("expense requires a description and positive amount")','Build a small expense tracker with add, list, total and clear operations. Add tests for empty descriptions, invalid amounts and an empty collection.','A working application with separated responsibilities, tests, a README and known limitations.','What is the strongest evidence that a capstone is complete?',['Acceptance criteria pass and the system is documented and testable','The code contains many classes','The interface has many colors','The application works only with one hard-coded example'],0,'Completion is demonstrated by verified requirements, tests and reproducible delivery.'),
  ]
};
export function getPythonModuleLessons(topic: string): InteractiveLesson[] | null {
  return pythonModuleLessons[topic] ?? null;
}
