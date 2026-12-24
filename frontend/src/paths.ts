import {courses, units} from './courses.ts'

export const tracks = {
  ...courses,
  dsa: {name:'Data structures & algorithms', short:'DSA', goal:'Find patterns in arrays and stacks.'},
  java: {name:'Java foundations',short:'Java',goal:'Write predictable Java with collections.'},
  sql: {name:'SQL for developers',short:'SQL',goal:'Turn rows into a useful report.'},
  ml: {name:'Machine learning',short:'ML',goal:'Evaluate a classifier you can trust.'},
}
export type Track = keyof typeof tracks
export type Lesson = {
  id:string; track:Track; title:string; intro:string; language:string; code:string;
  walkthrough:string; ask:string; options:string[]; answer:number; why:string
}
export const lessons: Lesson[] = [
  ...units,
  {
    id:'binary-search',track:'dsa',title:'Binary search',
    intro:'Look for a value in a sorted array by checking the middle. If it is smaller than your target, every element to its left is too small as well. The remaining interval roughly halves each time.',
    language:'Python',code:`def find(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    walkthrough:'For [3, 8, 12, 17] and target 12, index 1 holds 8. Move lo to 2. Index 2 holds 12, so return 2. The inclusive bounds let the loop check a single remaining element. Time O(log n), extra space O(1).',
    ask:'For [2, 5, 8, 11, 15], the target is 11. What is lo after the first comparison?',
    options:['2','3','4'],answer:1,why:'Index 2 contains 8. Discard indices 0 through 2 and start at 3.',
  },
  {
    id:'pair-sum',track:'dsa',title:'Find a pair with a hash map',
    intro:'For each value, ask whether an earlier value completes the target sum. Save the index of each number after checking its complement.',
    language:'Python',code:`def pair(values, target):
    seen = {}
    for i, x in enumerate(values):
        if target - x in seen:
            return (seen[target - x], i)
        seen[x] = i
    return None`,
    walkthrough:'With [6, 2, 7] and target 9, store 6 at index 0 and 2 at index 1. At 7 the missing value is 2. Return (1, 2). Average time and extra space are O(n).',
    ask:'What does pair([4, 4], 8) return?',options:['(0, 0)','None','(0, 1)'],answer:2,why:'The first 4 is stored after its lookup. The second 4 finds it at index 0.',
  },
  {
    id:'stack',track:'dsa',title:'Balance parentheses with a stack',
    intro:'The most recent open parenthesis must close first. A stack remembers open positions until a matching closing character arrives.',
    language:'Python',code:`def balanced(text):
    opened = []
    for i, char in enumerate(text):
        if char == '(':
            opened.append(i)
        elif char == ')':
            if not opened:
                return False
            opened.pop()
    return not opened`,
    walkthrough:'For (a(b)c), push 0 and 2, then pop 2 and 0. Letters have no effect. An unmatched closing parenthesis fails immediately. An unmatched opening one fails at the end.',
    ask:'Which input fails before the last character?',options:[')(()','(a)','(()'],answer:0,why:'The very first closing parenthesis in )(() has no matching opening parenthesis.',
  },
  {
    id:'java-equality',track:'java',title:'Compare Java strings',
    intro:'Two strings can contain identical characters and still be different objects. Use equals for a content comparison. Objects.equals also accepts null references.',
    language:'Java',code:`String left = new String("SQL");
String right = new String("SQL");
System.out.println(left == right);
System.out.println(left.equals(right));`,
    walkthrough:'Each new expression creates a distinct object. The first line prints false because the references differ. The second prints true because the characters match.',
    ask:'Which expression compares two possibly null strings by value?',options:['left == right','java.util.Objects.equals(left, right)','left.length() == right.length()'],answer:1,why:'Objects.equals handles null safely and otherwise uses content equality for strings.',
  },
  {
    id:'java-map',track:'java',title:'Count events with HashMap',
    intro:'A map associates a key with a value. For a frequency table, use the event name as the key and its count as the value.',
    language:'Java',code:`var counts = new java.util.HashMap<String, Integer>();
for (String event : java.util.List.of("read", "run", "read")) {
    counts.merge(event, 1, Integer::sum);
}
System.out.println(counts.get("read"));`,
    walkthrough:'The first read inserts 1. The second read adds 1 to the existing count. The printed value is 2. Each distinct event occupies one entry.',
    ask:'What is counts.size() after the loop?',options:['1','3','2'],answer:2,why:'Only read and run are distinct keys.',
  },
  {
    id:'java-copy',track:'java',title:'Protect a list from accidental edits',
    intro:'Assigning a list to another variable shares the same object. A snapshot is useful when callers should see the current items without being able to edit the list.',
    language:'Java',code:`var topics = new java.util.ArrayList<String>();
topics.add("SQL");
var snapshot = java.util.List.copyOf(topics);
topics.add("Java");
System.out.println(snapshot);`,
    walkthrough:'The snapshot prints [SQL]. The later addition changes only topics. List.copyOf is shallow, so it does not freeze mutable elements inside a list.',
    ask:'What happens if you call snapshot.add("ML")?',options:['UnsupportedOperationException','Both lists change','Only the snapshot changes'],answer:0,why:'List.copyOf returns an unmodifiable list.',
  },
  {
    id:'sql-filter',track:'sql',title:'Filter and order rows',
    intro:'Imagine a table attempts(student, score). Use WHERE to select individual attempts, then ORDER BY to sort the rows that remain.',
    language:'SQL',code:`SELECT student, score
FROM attempts
WHERE score >= 70
ORDER BY score DESC, student ASC;`,
    walkthrough:'For Meera 70, Ravi 65 and Isha 90, the result is Isha 90 followed by Meera 70. The second sort key makes tied scores appear in name order.',
    ask:'Which scores survive the filter from 69, 70 and 71?',options:['71 only','70 and 71','All three'],answer:1,why:'The >= comparison includes 70.',
  },
  {
    id:'sql-groups',track:'sql',title:'Group attempts by student',
    intro:'Group related rows to compute one result per student. WHERE filters individual rows. HAVING filters the groups after aggregation.',
    language:'SQL',code:`SELECT student, AVG(score) AS mean_score
FROM attempts
GROUP BY student
HAVING COUNT(*) >= 2;`,
    walkthrough:'Isha scores 60 and 90. Ravi scores 95 once. Only Isha appears, with an average of 75. In a real system group by a unique student ID to avoid merging namesakes.',
    ask:'Where should you exclude attempts with missing scores before grouping?',options:['ORDER BY','HAVING AVG(score) > 0','WHERE score IS NOT NULL'],answer:2,why:'WHERE removes those rows before COUNT(*) and AVG run.',
  },
  {
    id:'sql-joins',track:'sql',title:'Keep unmatched rows with LEFT JOIN',
    intro:'A leaderboard should include students who have not attempted a quiz yet. Put students on the left and match any attempts using their student ID.',
    language:'SQL',code:`SELECT s.id, COUNT(a.id) AS passes
FROM students s
LEFT JOIN attempts a
  ON a.student_id = s.id AND a.score >= 70
GROUP BY s.id;`,
    walkthrough:'If a student has no passing attempt, the join keeps the student and supplies NULL attempt fields. COUNT(a.id) skips NULL, giving zero. Moving the score filter into WHERE would lose this student.',
    ask:'How many rows does COUNT(*) count for a student with no match?',options:['1','0','NULL'],answer:0,why:'One row is preserved even though the attempt columns are NULL.',
  },
  {
    id:'ml-split',track:'ml',title:'Avoid train and test leakage',
    intro:'If one student contributes many nearly identical answers, a random row split can put related examples on both sides. To evaluate new students, split by student ID.',
    language:'Python',code:`from sklearn.model_selection import GroupShuffleSplit
splitter = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=7)
train, test = next(splitter.split(X, y, groups=student_ids))`,
    walkthrough:'All rows for a given student stay together. The 20% target applies to groups, so the fraction of rows can differ. Fit preprocessing only on the training rows.',
    ask:'For generalization to unseen synthetic templates, which grouping makes sense?',options:['Row number','Template family','Predicted label'],answer:1,why:'Keeping a template family together prevents near-identical variants from crossing the split.',
  },
  {
    id:'ml-recall',track:'ml',title:'Read precision and recall',
    intro:'A spam filter can block good mail or miss spam. Precision asks how many flagged messages are spam. Recall asks how much of the actual spam was flagged.',
    language:'Python',code:`tp, fp, fn = 18, 2, 6
precision = tp / (tp + fp)
recall = tp / (tp + fn)
print(precision, recall)`,
    walkthrough:'18 of 20 flags are correct, giving 90% precision. The filter finds 18 of 24 spam messages, giving 75% recall. The two denominators answer different questions.',
    ask:'What happens to precision if false positives rise but true positives stay fixed at 18?',options:['It falls','It rises','It stays fixed'],answer:0,why:'The numerator stays fixed while the denominator increases.',
  },
  {
    id:'ml-coverage',track:'ml',title:'Know when to abstain',
    intro:'A model can defer uncertain cases for review. Measure both accuracy on answered cases and the fraction of all cases it answered.',
    language:'Python',code:`total, answered, correct = 100, 60, 54
coverage = answered / total
accuracy = correct / answered if answered else None`,
    walkthrough:'The model answers 60% of cases and gets 90% of those right. It still leaves 40 cases for a reviewer. Compare thresholds using validation data before testing.',
    ask:'How many of all 100 cases received a correct automatic answer?',options:['90','60','54'],answer:2,why:'Of the 60 answered cases, 54 were correct and 6 were wrong.',
  },
]

export function readProgress(raw:string | null):string[] {
  try {
    const result=JSON.parse(raw || '[]')
    return lessons.filter(l=>Array.isArray(result) && result.includes(l.id)).map(l=>l.id)
  } catch {return []}
}
export function resume(done:string[], last:string|null) {
  const pending=lessons.filter(l=>!done.includes(l.id))
  const current=lessons.find(l=>l.id===last)
  return pending.find(l=>l.id===last) ?? pending.find(l=>l.track===current?.track) ?? pending[0] ?? lessons[0]
}
export const values=[2,5,8,12,17,21,29]
export function trace(target:number) {
  let low=0, high=values.length-1
  const steps=[]
  while(low<=high){
    const mid=Math.floor((low+high)/2)
    const v=values[mid]
    steps.push({low,high,mid,detail:v===target?'Found '+target+' at index '+mid+'.':
      v<target?v+' < '+target+' · Search right.':v+' > '+target+' · Search left.'})
    if(v===target) return steps
    if(v<target) low=mid+1
    else high=mid-1
  }
  steps.push({low,high,mid:-1,detail:'No candidates left. Target not found.'})
  return steps
}
