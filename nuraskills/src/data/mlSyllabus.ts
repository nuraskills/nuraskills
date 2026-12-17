export type MLSyllabusUnit = {
  title: string;
  lessons: string[];
  challenges: number;
  questions: number;
};

export type MLSyllabusSection = {
  title: string;
  description: string;
  lessons: number;
  challenges: number;
  questions: number;
  units: MLSyllabusUnit[];
};

export const mlSyllabus: MLSyllabusSection[] = [
  {
    title: 'Data and Plots',
    description: 'Build the data foundations of a machine-learning workflow: arrays, tables, data inspection and visual explanations. Work with small, understandable datasets and learn to communicate what the data shows.',
    lessons: 60, challenges: 59, questions: 250,
    units: [
      {title:'Introduction',challenges:3,questions:20,lessons:['Hello, Machine Learning','What Is a Model?','Importing Libraries','Your First Plot']},
      {title:'NumPy Arrays',challenges:5,questions:20,lessons:['Creating Arrays','Shape and Size','Ranges of Numbers','Indexing and Slicing','Recap: Temperature Grid']},
      {title:'Array Math',challenges:6,questions:25,lessons:['Math on Whole Arrays','Summary Statistics','Statistics by Axis','Broadcasting','Boolean Masks','Recap: Exam Scores']},
      {title:'Shaping Data',challenges:4,questions:15,lessons:['Reshaping Arrays','Joining Arrays','Random Numbers','Recap: Dice Simulation']},
      {title:'Line and Scatter Plots',challenges:6,questions:25,lessons:['Labels and Titles','Scatter Plots','Several Lines and Legends','Colors and Markers','Figures and Axes','Recap: Weekly Steps']},
      {title:'Charts for Data',challenges:5,questions:20,lessons:['Bar Charts','Histograms','Several Charts in One','Images as Arrays','Recap: Rainfall Report']},
      {title:'pandas DataFrames',challenges:6,questions:25,lessons:['Series','DataFrames','Reading CSV Files','Inspecting Data','Selecting Columns','Recap: Movie Ratings']},
      {title:'Filtering and Sorting',challenges:5,questions:20,lessons:['Selecting Rows','Filtering Rows','Sorting Values','New Columns','Recap: Top Products']},
      {title:'Grouping and Cleaning',challenges:5,questions:20,lessons:['Counting Values','Grouping Data','Several Summaries','Missing Values','Recap: Survey Results']},
      {title:'Plotting DataFrames',challenges:5,questions:20,lessons:['Plotting a DataFrame','Scatter from Columns','One Color per Group','Histogram of a Column','Recap: Cafe Sales']},
      {title:'Datasets for ML',challenges:5,questions:20,lessons:['Built-in Datasets','Features and Labels','Exploring by Class','Plotting the Classes','Recap: Wine Dataset']},
      {title:'Final Challenges',challenges:4,questions:20,lessons:['Sales Report','Sensor Readings','Digits at a Glance','Penguin Explorer']}
    ]
  },
  {
    title: 'Statistics for ML',
    description: 'Develop statistical intuition for model building: distributions, probability, sampling, outliers, relationships, trend lines, group comparisons and feature preparation.',
    lessons: 64, challenges: 63, questions: 265,
    units: [
      {title:'Center and Spread',challenges:6,questions:25,lessons:['Mean and Median','Percentiles and Quartiles','Variance and Std','Sample or Population?','The Most Common Value','Recap: Delivery Times']},
      {title:'Distributions',challenges:6,questions:25,lessons:['Density Histograms','Shapes of Data','The Normal Curve','The 68-95-99.7 Rule','Z-Scores','Recap: Battery Life']},
      {title:'Probability by Simulation',challenges:6,questions:25,lessons:['Probability as Frequency','The Law of Large Numbers','Sums of Dice','Expected Value','Conditional Probability','Recap: Dice Stall Odds']},
      {title:'Samples and Populations',challenges:5,questions:20,lessons:['Population and Sample','Sample Means Vary','The Sampling Distribution','Bigger Samples, Less Noise','Recap: Polling a Town']},
      {title:'Outliers',challenges:5,questions:20,lessons:['Box Plots','The IQR Rule','The Z-Score Rule','Handling Outliers','Recap: Sensor Glitches']},
      {title:'Relationships',challenges:5,questions:25,lessons:['Reading Scatter Plots','Correlation','Correlation Matrix','Correlation Heatmaps','Correlation Is Not Cause','Recap: Ice Cream and Sun']},
      {title:'Trend Lines',challenges:6,questions:25,lessons:['Residuals','Least Squares Fit','Drawing the Fit','Predicting with a Line','How Good Is the Fit?','Recap: Practice Hours']},
      {title:'Comparing Groups',challenges:6,questions:25,lessons:['Box Plots by Group','Difference in Means','Could It Be Chance?','P-Values','The t-Test','Recap: A/B Test']},
      {title:'Feature Scaling',challenges:5,questions:20,lessons:['Why Scale Features','Min-Max Scaling','Standardization','Scaling Features in Practice','Recap: Climbing Partners']},
      {title:'Encoding Categories',challenges:4,questions:15,lessons:['Categories as Numbers','One-Hot Encoding','Binning Numbers','Recap: Car Listings']},
      {title:'Exploring a Dataset',challenges:5,questions:20,lessons:['A First Look','Every Feature at Once','Features Against the Label','Two Best Features','Recap: Diabetes Data']},
      {title:'Final Challenges',challenges:4,questions:20,lessons:['Train Delays','Air Quality','Wine Chemistry','Clinic Survey']}
    ]
  },
  {
    title: 'Supervised Learning',
    description: 'Train predictive systems from labelled examples. Learn regression, classification, model evaluation, trees, ensembles, validation and reusable end-to-end workflows.',
    lessons: 58, challenges: 58, questions: 240,
    units: [
      {title:'Your First Model',challenges:5,questions:20,lessons:['Learning from Examples','Train and Test Sets','Fit and Predict','Scoring a Model','Recap: Seed Sorter']},
      {title:'Nearest Neighbors',challenges:5,questions:20,lessons:['How k-NN Decides','Choosing k','Decision Boundaries','Scaling for Neighbors','Recap: Wine Neighbors']},
      {title:'Linear Regression',challenges:5,questions:20,lessons:['Predicting Numbers','Several Features','Measuring Errors','Residual Plots','Recap: Bike Rentals']},
      {title:'Logistic Regression',challenges:5,questions:20,lessons:['Yes-or-No Predictions','The Decision Threshold','Weights as Evidence','Several Classes','Recap: Spam Filter']},
      {title:'Measuring Classifiers',challenges:6,questions:25,lessons:['The Confusion Matrix','Precision and Recall','The F1 Score','Imbalanced Classes','ROC Curves','Recap: Screening Test']},
      {title:'Decision Trees',challenges:5,questions:20,lessons:['Trees Ask Questions','Reading a Tree','Tree Depth','Feature Importance','Recap: Loan Decisions']},
      {title:'Overfitting',challenges:5,questions:20,lessons:['Underfit and Overfit','Learning Curves','Regularization','Validation Sets','Recap: Tuning a Tree']},
      {title:'Cross-Validation',challenges:4,questions:15,lessons:['K-Fold Validation','Comparing Models Fairly','Grid Search','Recap: Skateboard Repairs']},
      {title:'Ensembles',challenges:4,questions:15,lessons:['Random Forests','Why Forests Work','Gradient Boosting','Recap: Forest Ranger']},
      {title:'Pipelines',challenges:5,questions:20,lessons:['Pipelines','Mixed Columns','Imputing in a Pipeline','Tuning a Pipeline','Recap: Clean and Predict']},
      {title:'Project: Penguin Species',challenges:5,questions:25,lessons:['Meet the Penguins','Prepare the Data','Choose a Model','Tune the Winner','Ship the Model']},
      {title:'Final Challenges',challenges:4,questions:20,lessons:['Diabetes Progress','Credit Approval','Handwritten Digits','Customer Churn']}
    ]
  },
  {
    title: 'Unsupervised Learning',
    description: 'Discover structure when labels are absent. Explore clustering, similarity, dimensionality reduction, anomaly detection and practical interpretation through applied projects.',
    lessons: 51, challenges: 51, questions: 210,
    units: [
      {title:'Finding Groups',challenges:5,questions:20,lessons:['Learning Without Labels','Measuring Similarity','K-Means by Hand','K-Means in a NuraSkills Lab','Recap: Gym Members']},
      {title:'Choosing k',challenges:5,questions:20,lessons:['Inertia','The Elbow Method','Silhouette Scores','Scale Before Clustering','Recap: Delivery Zones']},
      {title:'Reading Clusters',challenges:5,questions:20,lessons:['Profiling Clusters','Centers in Real Units','Clusters vs Known Labels','When K-Means Fails','Recap: Tea Tasting']},
      {title:'Hierarchical Clustering',challenges:4,questions:15,lessons:['Merging Step by Step','Agglomerative Models','Dendrograms','Recap: Dog Breeds']},
      {title:'Density Clustering',challenges:4,questions:15,lessons:['Density-Based Clustering','Noise Points','Choosing a Neighborhood Radius','Recap: City Lights']},
      {title:'Fewer Dimensions',challenges:5,questions:20,lessons:['Too Many Features','Projections','Principal Component Analysis','Explained Variance','Recap: Bird Songs']},
      {title:'PCA in Practice',challenges:5,questions:20,lessons:['Seeing 64 Dimensions','Components as Patterns','Compress and Rebuild','PCA Before a Model','Recap: Face Scanner']},
      {title:'Anomaly Detection',challenges:5,questions:20,lessons:['Finding the Odd Ones','Isolation-Based Detection','Local Density Outliers','Anomaly Scores','Recap: Server Watch']},
      {title:'Clusters at Work',challenges:4,questions:15,lessons:['Customer Segments','Clusters as Features','Image Colors','Recap: Playlist Moods']},
      {title:'Project: Digit Explorer',challenges:5,questions:25,lessons:['Look at the Digits','Shrink with PCA','Cluster the Digits','Name the Clusters','Find the Odd Ones']},
      {title:'Final Challenges',challenges:4,questions:20,lessons:['Shopping Segments','Card Fraud Watch','Star Clusters','Two Kinds of Cells']}
    ]
  }
];

export const mlSyllabusTotals = mlSyllabus.reduce((total, section) => ({
  lessons: total.lessons + section.lessons,
  challenges: total.challenges + section.challenges,
  questions: total.questions + section.questions
}), {lessons:0,challenges:0,questions:0});
