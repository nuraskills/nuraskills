import type { Tech } from './content';
import type { TopicLearningContent } from './learningContent';

export type InteractiveLesson = {
  title: string;
  goal: string;
  explanation: string;
  example: string;
  code: string;
  challenge: string;
  expected: string;
  question: string;
  choices: string[];
  answer: number;
  rationale: string;
};

const supervisedLearning: InteractiveLesson[] = [
  {
    title: 'Learning from labelled examples',
    goal: 'Distinguish features from labels and decide whether a task is classification or regression.',
    explanation: 'A supervised dataset contains examples with known answers. Each row is one observation. Features describe that observation; the label is the value the model must learn to predict. A category such as a species is a classification target. A continuous quantity such as a delivery time is a regression target.',
    example: 'A seed dataset might contain area, perimeter and groove length as features, with seed variety as the label. A model learns how those measurements relate to the known variety, then predicts the variety for a seed it has not seen.',
    code: 'import pandas as pd\n\nseeds = pd.DataFrame({\n    "area": [14.2, 12.8, 16.1, 13.4],\n    "groove": [5.1, 4.7, 5.8, 4.9],\n    "variety": ["Kama", "Rosa", "Kama", "Rosa"]\n})\nX = seeds[["area", "groove"]]\ny = seeds["variety"]\nprint(X.shape, y.nunique())',
    challenge: 'A scooter dataset has brand, mileage_km and resale_price columns. Identify a sensible feature matrix and choose which target makes this a regression task. Explain why brand should not be treated as a continuous measurement.',
    expected: 'Use brand and mileage_km as candidate input features and resale_price as the numeric target. Encode brand before fitting a model.',
    question: 'Which target is a regression target?',
    choices: ['Seed variety', 'Fraud: yes or no', 'House price in rupees', 'Penguin species'],
    answer: 2,
    rationale: 'A house price is a numeric quantity. Predicting it is regression; the other examples are categories.'
  },
  {
    title: 'Train and test sets',
    goal: 'Measure generalization using examples that were not used to fit the model.',
    explanation: 'A model can memorize patterns in its training rows. Evaluating it on those same rows gives an optimistic estimate. A test set is held back until the end and acts as a proxy for unseen data. Keep the test set out of preprocessing decisions, feature selection and hyperparameter tuning.',
    example: 'With 150 Iris observations and a 25% test split, 112 rows are used for training and 38 are held out. A fixed random_state makes the split reproducible. For classification, stratification can preserve class proportions when the dataset is small or imbalanced.',
    code: 'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\n\niris = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(\n    iris.data, iris.target, test_size=0.25,\n    random_state=0, stratify=iris.target\n)\nprint(X_train.shape, X_test.shape)',
    challenge: 'A wildlife camera records 200 observations: 140 foxes and 60 badgers. Split the data with test_size=0.25 and random_state=0. Use stratify=y. Print the train and test sizes and verify that both sets retain approximately the same class proportions.',
    expected: 'The split contains 150 training rows and 50 test rows. Stratification keeps the fox/badger proportions close to 70%/30% in both sets.',
    question: 'Why should the test set remain untouched during model selection?',
    choices: ['It makes training faster', 'It provides an unbiased final estimate on held-out data', 'It removes missing values', 'It guarantees 100% accuracy'],
    answer: 1,
    rationale: 'Repeatedly using test results to choose a model leaks information from the test set into the development process.'
  },
  {
    title: 'Fit a model and make predictions',
    goal: 'Connect the fit and predict steps in a reproducible scikit-learn workflow.',
    explanation: 'An estimator learns parameters from examples through fit(X_train, y_train). After fitting, predict(X_new) applies the learned relationship to new feature rows. The feature columns and their order at prediction time must match the training input.',
    example: 'A k-nearest-neighbors classifier stores the training examples and predicts a new flower from the labels of nearby flowers. The number of neighbors is a model hyperparameter, not a value learned from the test set.',
    code: 'from sklearn.neighbors import KNeighborsClassifier\n\nmodel = KNeighborsClassifier(n_neighbors=5)\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)\nprint(predictions[:5])',
    challenge: 'Fit a KNeighborsClassifier with five neighbors using the training split. Predict the labels for X_test and print the first five predictions. Do not call fit with the test data.',
    expected: 'Call model.fit(X_train, y_train), then model.predict(X_test). The model must not learn from y_test.',
    question: 'Which call learns model parameters from labelled training rows?',
    choices: ['model.predict(X_test)', 'model.score(X_test, y_test)', 'model.fit(X_train, y_train)', 'train_test_split(X, y)'],
    answer: 2,
    rationale: 'fit receives the training features and labels and learns the relationship used for later predictions.'
  },
  {
    title: 'Score the model honestly',
    goal: 'Calculate a baseline and interpret a held-out evaluation score.',
    explanation: 'A score has meaning only in relation to the task and a baseline. Accuracy is the fraction of correct predictions, but it can hide poor minority-class performance. Compare against a simple strategy and inspect class-specific errors before deciding that a model is useful.',
    example: 'If 90% of transactions are legitimate, a classifier that always predicts legitimate already reaches 90% accuracy while detecting no fraud. Precision, recall and a confusion matrix reveal this failure.',
    code: 'from sklearn.metrics import accuracy_score, confusion_matrix\n\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)\nprint("Accuracy:", accuracy_score(y_test, predictions))\nprint(confusion_matrix(y_test, predictions))',
    challenge: 'Evaluate your fitted classifier on X_test. Print accuracy and a confusion matrix. Write one sentence explaining which type of error would be most costly in the application you chose.',
    expected: 'Report a held-out accuracy and a confusion matrix. Your interpretation should name the costly error (for example, a false negative in fraud detection) rather than relying on accuracy alone.',
    question: 'A fraud detector misses most fraudulent transactions but has high accuracy. What should you inspect next?',
    choices: ['Only the training accuracy', 'Recall for the fraud class and the confusion matrix', 'The number of Python comments', 'The model name'],
    answer: 1,
    rationale: 'Recall measures the fraction of actual fraud cases detected. The confusion matrix exposes false negatives and false positives.'
  },
  {
    title: 'Mini-project: build a seed classifier',
    goal: 'Assemble a complete, leakage-aware supervised learning workflow.',
    explanation: 'A useful first model is a complete experiment, not just a fit call. Define the prediction target, inspect the data, split it, establish a baseline, train a candidate model and evaluate once on held-out data. Record the random seed and the metric so the result can be reproduced.',
    example: 'For a seed-variety classifier, use numeric seed measurements as features and variety as the target. Compare a majority-class baseline with a scaled k-nearest-neighbors model. Scaling belongs inside a pipeline so it is fitted only on training folds.',
    code: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import classification_report\n\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)\nprint(classification_report(y_test, predictions))',
    challenge: 'Complete the seed classifier: document the unit of observation, feature columns and target; split the data; fit a pipeline; compare it with a baseline; report per-class precision and recall; and describe one limitation.',
    expected: 'A reproducible notebook or script with a fixed split, a baseline, a fitted pipeline, held-out metrics and a short error analysis.',
    question: 'Why place StandardScaler inside a scikit-learn pipeline?',
    choices: ['To scale the test set using all available data', 'To ensure scaling is fitted within each training fold and avoid leakage', 'To turn classification into regression', 'To remove the need for a test set'],
    answer: 1,
    rationale: 'A pipeline keeps preprocessing inside the training process, preventing information from validation or test rows from influencing fitted transformations.'
  }
];

function genericLessons(tech: Tech, topic: string, base: TopicLearningContent): InteractiveLesson[] {
  const language = tech.id === 'ml' || tech.id.includes('data') ? 'Python' : tech.id.includes('kubernetes') || tech.id.includes('devops') ? 'YAML and the command line' : tech.id.includes('cloud') ? 'cloud configuration and CLI tools' : tech.id.includes('git') ? 'Git' : 'the tools used in this field';
  return [
    {
      title: 'Build the mental model',
      goal: 'Explain the purpose, inputs, outputs and boundaries of this topic.',
      explanation: base.overview + ' Start by naming the problem this technique solves, the assumptions it makes and the conditions under which it is not appropriate.',
      example: base.whyItMatters,
      code: '# Investigation notes\ntopic = ' + JSON.stringify(topic) + '\nproblem = "What decision or behavior must this help us improve?"\ninputs = ["evidence", "constraints", "requirements"]\nprint(topic, problem, inputs)',
      challenge: 'Write a short problem statement for ' + topic + '. Identify the input, expected output, one important constraint and one failure mode. Do not begin by choosing a tool.',
      expected: 'A concise statement that identifies the real problem, the observable outcome, constraints and a testable failure condition.',
      question: 'What should be established before selecting an implementation?',
      choices: ['The problem, constraints and acceptance criteria', 'The most popular framework', 'The longest possible feature list', 'The final UI color'],
      answer: 0,
      rationale: 'A clear problem definition gives the implementation a measurable purpose and prevents tool-first design.'
    },
    {
      title: 'Work through a practical example',
      goal: 'Apply the central ideas to a realistic scenario.',
      explanation: base.whyItMatters + ' Work through the process in small steps. Record the evidence at each stage and distinguish observed results from assumptions.',
      example: base.concepts.join('\n'),
      code: '# Reproducible workflow\nsteps = ["inspect inputs", "apply the method", "check the result"]\nfor number, step in enumerate(steps, start=1):\n    print(f"{number}. {step}")',
      challenge: base.practice,
      expected: 'A repeatable walkthrough with inputs, steps, observed output and a short explanation of the result.',
      question: 'What makes a practical example useful as engineering evidence?',
      choices: ['It can be repeated and its result inspected', 'It uses the newest tool', 'It avoids documenting assumptions', 'It has no failure cases'],
      answer: 0,
      rationale: 'Repeatability and observable results let another person verify the reasoning.'
    },
    {
      title: 'Apply it independently',
      goal: 'Produce a small artifact that demonstrates the skill.',
      explanation: 'Move from following an example to making a decision yourself. Choose a realistic input, implement the workflow, test normal and boundary cases, then explain the trade-offs and limitations.',
      example: base.exercise,
      code: '# Suggested implementation checklist\nchecks = ["normal case", "boundary case", "invalid input", "documented limitation"]\nfor check in checks:\n    print("VERIFY:", check)',
      challenge: base.exercise,
      expected: 'A working, documented artifact with at least one normal test, one boundary or failure test and an explanation of a design decision.',
      question: 'Which evidence best demonstrates that you can apply the topic?',
      choices: ['A copied definition', 'A working artifact with tests and a documented trade-off', 'A list of tool names', 'An unverified screenshot'],
      answer: 1,
      rationale: 'A tested artifact demonstrates application, while a copied definition only demonstrates recognition.'
    }
  ];
}

export function getDetailedLessons(tech: Tech, topic: string, base: TopicLearningContent): InteractiveLesson[] {
  if (tech.id === 'ml' && /^supervised learning$/i.test(topic.trim())) return supervisedLearning;
  return genericLessons(tech, topic, base);
}
