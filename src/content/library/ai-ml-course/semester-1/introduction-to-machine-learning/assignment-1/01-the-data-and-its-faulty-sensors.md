---
title: "[Draft] Q1: the data and its faulty sensors"
date: 2026-12-07
description: "What the two files hold, how the target is spread, and how each sensor's location decides which odd readings are errors: a block in Fahrenheit, zeros, spikes, an outdoor sensor stuck at 1.0 %, and sensors that froze for 15 hours or more."
---

Q1 asks for a description of the data (its size, how the target is spread, which cells are empty, which columns hold categories) and a check of the sensor readings for errors. Each sensor's location, given in the data dictionary (the file that describes every column), decides whether an unusual reading is an error or is normal for that place. The question also warns that some faulty readings look like ordinary values.

That warning is what makes Q1 harder than it looks. A rule that flags values far from the rest of their column, such as the IQR fences in [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/), would not work here: on the training file it would flag 1,035 bathroom humidity readings above 66.6 %, which come from showers, and pass a humidity sensor that repeats 38.13 % for 16 hours, which is broken.

## Two files, one after the other

```figure
files
The test file starts 40 minutes after the training file ends, so every test row is later than every training row.
```

The data comes from one house. Every 10 minutes a row records the temperature and humidity in nine places, the weather at the nearest airport, and the energy the appliances used. The target, `energy_30min_ahead`, is the appliance energy 30 minutes later, in watt-hours (Wh). Each file has 34 columns: a record id, the timestamp, 28 numeric readings, two categorical columns, an energy efficiency index and the target.

Sorted by time, each file has a row every 10 minutes with none missing (the notebook checks the training file with `train["date"].sort_values().diff()`, the gap between each row and the one before). So the data is a time series ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)), and the checks on runs below depend on that order. The test file covers May, warmer than any month in the training file.

## The target

```figure
target
More than half of the training rows fall in one bin, 50 to 99 Wh. About one row in ten is above 200 Wh, spread over a long range up to 1,080 Wh; the smallest bars are drawn at a minimum height so that they show.
```

`y_train.describe(percentiles=[0.1, 0.25, 0.5, 0.75, 0.9, 0.95, 0.99])` prints the count, mean, standard deviation and the percentiles in the list:

| 25 % | Median | 75 % | 90 % |
| --- | --- | --- | --- |
| 50 | 60 | 100 | 210 |

The lowest value is 10 Wh, and 99 percent of the rows are at or below 581.9 Wh. The target is skewed to the right: most values are low, and a long tail runs out on the high side (skewness 3.32, where a symmetric column has 0). The few large values pull the mean up to 98 Wh, almost as high as the 75th percentile, while the median stays at 60 Wh. The bursts are appliances switching on: they are real and are what the model has to predict, so no target value is removed.

## Gaps, categories and columns left out

`train.isna().sum()` counts the empty cells in each column. Three columns have gaps:

| Column | Training file | Test file |
| --- | --- | --- |
| `RH_5`, bathroom humidity | 479 (3.0 %) | 114 (2.9 %) |
| `T_out`, airport temperature | 353 (2.2 %) | 45 (1.1 %) |
| `occupancy_level` | 389 (2.5 %) | 104 (2.6 %) |

They are filled in the [pipeline of Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/) (the preprocessing steps and the model, fitted as one object) with values learned from the training file only.

Two columns hold categories. `occupancy_level` is low (5,415 training rows), medium (7,112) or high (2,866). `tariff_band` is off_peak (6,600), standard (6,542) or peak (2,640). Both are encoded as numbers in Q3.

Four columns are never features:

- `record_id` only names the row.
- `rv1` and `rv2` are random numbers that came with the original dataset. They are equal in every row and carry no information.
- `energy_efficiency_index` is computed at the end of the 30-minute window that starts at the current time. It does not exist when the prediction is made, so using it would give the model the answer. [Q7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/05-the-r2-that-was-too-good/) tests this.

## The way in: each sensor's range beside its location

The location enters the code as two lists of indoor sensors, taken from the data dictionary. The first look is each sensor's lowest, middle and highest reading:

```python
# T6 and RH_6 are outside, on the north side, so they are in neither list.
indoor_T = ["T1", "T2", "T3", "T4", "T5", "T7", "T8", "T9"]
indoor_RH = ["RH_1", "RH_2", "RH_3", "RH_4", "RH_5", "RH_7", "RH_8", "RH_9"]

(train[indoor_T + ["T6", "T_out"] + indoor_RH + ["RH_6", "RH_out"]]
    .describe().T[["min", "50%", "max"]])
```

`describe()` summarises each column, and `.T` turns the summary on its side so that each sensor is a row. Of the three numbers, the lowest and highest are the ones that stand out:

| Sensor | Lowest | Highest |
| --- | --- | --- |
| `T2` living room | 16.1 | ==67.0== |
| `T5` bathroom | 15.3 | ==61.3== |
| `T9` parents' room | ==0.0== | 23.8 |
| `T6` outside | -6.1 | 21.3 |
| `RH_1` kitchen | 27.7 | ==104.6== |
| `RH_3` laundry | ==0.0== | 50.2 |
| `RH_5` bathroom | 35.4 | 96.3 |
| `RH_7` ironing room | ==-2.1== | 51.4 |
| `RH_9` parents' room | 29.2 | ==112.0== |
| `RH_6` outside | ==1.0== | 99.9 |

Two facts turn the locations into limits. A room inside a heated house stays between about 15 and 25 °C, so an indoor temperature below 10 or above 35 °C is not a room temperature. Relative humidity is a percentage of the most water the air can hold, so it cannot be 0 or less, or more than 100, anywhere. The temperature limits apply to `indoor_T` only, so they never judge `T6`. The humidity limits apply to `indoor_RH` and to `RH_6`, because they hold outdoors as well. So -6.1 °C on `T6` is a winter reading, and 0.0 °C on `T9`, in a heated bedroom, is a fault.

## Faults that one reading shows

```figure
range
Each stretch is 19 readings, three hours. The readings outside the allowed band have normal readings on both sides, so the room did not change: the sensor or the recording did.
```

Three kinds of fault are visible in a single reading: zeros where a reading was dropped (3 on `T9`, 8 on `RH_3` in the laundry), single spikes (one on `T5`), and humidity outside 0 to 100 (one each on `RH_1`, `RH_7`, `RH_9`). Each one is set to missing (`NaN`, the value pandas uses for an empty cell). In the test file the same limits find zeros on `T7` (2) and `RH_3` (5), a spike of 58.2 on `T1`, and humidity of 101.3 on `RH_2` and -4.0 on `RH_6`.

The rest of the row is kept: its other readings are good, and deleting rows would break the 10-minute steps of the series. The pipeline later fills the empty cell with the column's median from the training file. Filling it from the readings on either side (interpolation) would use the reading after, which does not exist yet when a prediction is made.

## A block in the wrong unit

```figure
fahrenheit
The 36 filled dots are the readings as recorded. The rings are the same readings converted from Fahrenheit: they join the dots on either side.
```

`T2` is above 35 in 36 readings, all in one block on 17 February from 09:00 to 14:50. The reading before the block is 17.46 and the reading after it is 19.50. A living room does not jump by 46 degrees in 10 minutes and stay there for six hours. If the block is in Fahrenheit, the conversion

$$
C = (F - 32) \times \frac{5}{9}
$$

gives 17.4 °C for the first reading of the block (63.3) and 19.4 °C for the last (66.97), where $F$ is the reading in Fahrenheit and $C$ the same temperature in Celsius. Both continue the readings beside them. So the unit was wrong, and these readings are converted instead of removed.

The two single spikes were tested the same way and failed. Read as Fahrenheit, 61.3 on `T5` would be 16.3 °C between neighbours of 19.2 and 19.1, and 58.2 on `T1` would be 14.6 °C between neighbours of 24.5 and 24.4. Neither fits, so they are spikes and are set to missing.

## An outdoor sensor stuck at 1.0 %

```figure
floor
RH_6 (solid line) falls each day and then lies flat at exactly 1.0 % for hours. At those times the airport (dashed) reads between 31 and 64 %.
```

`RH_6` is outside, on the north side of the house. It reads exactly 1.0 % in 228 training rows (1.4 percent) and in 1,221 test rows (30.9 percent). A value of 1.0 is inside 0 to 100, so the range check passes it. A second sensor shows the fault: in the same rows the airport's `RH_out` averages 49 % and is never below 31 % in the training file (50 % and 24 % in the test file). The air around the house cannot be almost perfectly dry while the airport nearby reads 50 %. So 1.0 is the value this sensor sticks at when it stops measuring, and those readings are set to missing.

## A frozen sensor

```figure
frozen
The kitchen sensor RH_1 (solid line) repeats 38.13 % from 13:00 on 8 March to 04:50 the next morning, while the living room sensor RH_2 (dashed) keeps moving.
```

Every reading in the flat stretch is normal: 38.13 % is close to the median of `RH_1`, 39.5 %, so no check of one value at a time can find this fault. The fault shows only as a run, a stretch of identical readings in time order. Room humidity changes all the time with cooking, breathing and open doors, so a long run means the sensor stopped reporting new values.

`frozen()` marks the readings to remove:

```python
def frozen(series, min_run=90):
    group = (series != series.shift()).cumsum()
    run_length = series.groupby(group).transform("size")
    return (run_length >= min_run) & series.eq(series.shift())
```

- `series.shift()` is the same column moved down one row, so `series != series.shift()` is true wherever a reading differs from the one before it. That is the start of a new run.
- `cumsum()` adds up those trues as a running total, so every row of one run gets the same number.
- `groupby(group).transform("size")` writes, on every row, how many rows its run has.
- The last line marks a reading when its run has 90 readings or more and it repeats the reading before it. The first reading of a run was a real measurement, so it is not marked.

```figure
runs
The longest run of each indoor humidity sensor in the training file. Two sensors pass the limit, and the other six stop at 25 readings or fewer.
```

The rule finds `RH_1` (96 readings at 38.13) and `RH_8` in the teenager's room (122 readings, 20 hours, at 48.7), and removes 95 + 121 = 216 readings. Applied unchanged to the test file it finds one run, `RH_4` in the office (108 readings, 18 hours), and removes 107.

Any limit from 43 to 96 readings removes exactly these readings in both files, and 90 (15 hours) is inside that range. A lower limit would also remove a second run on `RH_8`: 42 readings at 39.5 % through the night of 1 April, between readings of 39.4 and 39.53. Humidity barely changes on a quiet night, so those readings are probably real.

The rule is applied to humidity only. Temperatures repeat for up to 78 readings in the training file (13 hours, `T7`) and 79 in the test file (`T9`), because a heated room changes slowly at night and the sensors report in coarse steps.

## One function for both files

All the rules live in one function, so the test file gets exactly the treatment the training file got. The notebook's version also counts what each rule changed; that part is cut here.

```python
def clean_sensors(df):
    df = df.sort_values("date").copy()
    hot = df["T2"] > 35
    df.loc[hot, "T2"] = (df.loc[hot, "T2"] - 32) * 5 / 9
    for c in indoor_T:
        df.loc[(df[c] < 10) | (df[c] > 35), c] = np.nan
    for c in indoor_RH + ["RH_6"]:
        df.loc[(df[c] <= 0) | (df[c] > 100), c] = np.nan
    df.loc[df["RH_6"] == 1.0, "RH_6"] = np.nan
    for c in indoor_RH:
        df.loc[frozen(df[c]), c] = np.nan
    return df.sort_index()
```

`df.loc[rows, column] = value` writes a value into the chosen rows of one column, and `|` is "or" between two columns of true and false. The rows are sorted by time first because `frozen()` needs them in order, and `sort_index()` puts them back afterwards.

The notebook prints how many readings each rule changed:

| Rule | Training | Test |
| --- | --- | --- |
| `T2` in Fahrenheit, converted | 36 | 0 |
| Indoor temperature outside 10 to 35 °C | 4 | 3 |
| Humidity at or below 0 or above 100 % | 11 | 7 |
| `RH_6` at 1.0 % | 228 | 1,221 |
| Frozen humidity sensor | 216 | 107 |

The zeros on `RH_3` fall under the humidity limits, and the zeros on `T9` and `T7`, with the two spikes, under the temperature limits. Only the Fahrenheit block is converted; the rest are set to missing.

The limits (10 to 35 °C, 0 to 100 %, the value 1.0, the 90 readings) came from physics, the data dictionary and the training file. None was chosen by looking at the test file, which is only reported on.

## Unusual readings that were kept

| Reading | Why it is plausible there |
| --- | --- |
| `T6` down to -6.1 °C | Outdoors in winter; the airport agrees |
| `RH_5` up to 96.3 % | The bathroom, after a shower |
| `RH_6` at 99.9 %, `RH_out` at 100 % | Outdoor air in rain or fog |
| Temperatures flat for up to 13 hours | A heated room at night |
| Visibility at 40 km in 33 percent of rows | The airport reports once an hour, and 40 is a common value; the highest is 66 |
| Energy up to 1,080 Wh | Real bursts of appliance use |

## What the cleaning is worth

Each fault was found by a different comparison: against the limits for the sensor's location, against the readings beside it in time, or against a second sensor. The IQR fences compare a reading only with the rest of its column, so they would flag readings in the table above (`RH_5` above 66.6 %, energy above 175 Wh, visibility above 56.5 km) and miss the frozen sensors and `RH_6` at 1.0, which sit inside the fences. [Q8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/06-dropping-rows-and-outliers/) tests that rule in full.

The cleaning has four limits.

- `RH_6` is at 1.0 in 30.9 percent of the test rows and 1.4 percent of the training rows. Filling those cells with the training median, a winter value, is a weak fix; [Q4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/03-one-change-at-a-time/) tests dropping the column instead.
- The frozen rule needs the whole run. In live use a reading could be flagged only after its run had lasted 15 hours.
- The cleaning did not improve the model. In Q4, [Lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/), whose penalty can set a weight to exactly zero, gives the same predictions with raw readings, because it gives zero weight to every column the cleaning changed in either file. [Ridge](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/), whose penalty keeps every column, had a mean absolute error (the average size of an error) 0.62 Wh lower with raw readings, mostly because of `RH_6`.
- Readings just above 1.0, mostly between 1 and 2 %, are kept, and the notebook does not deal with them. The airport reads 44 % or more at those times, so they are probably too low as well. The rule stops at 1.0, the value the sensor sticks at. Lasso gives `RH_6` a weight of zero, so this changes no result.

## Test yourself

1. `T6` reads -6.1 °C and `T9` reads 0.0 °C. Which one is an error, and what decides it?
2. What does each of the three lines of `frozen()` compute?
3. The block of 36 readings on `T2` was converted from Fahrenheit, and the reading of 61.3 on `T5` was not. What test separates them?
4. Why is the limit for a frozen sensor 90 readings and not 30?
5. The rule for `RH_6` at 1.0 removes 30.9 percent of the test readings and 1.4 percent of the training readings. Why is it still fair to apply it to the test file?

> **Answers.**
>
> 1. The 0.0 on `T9`, in a heated bedroom, where the readings beside it are about 18.4 °C. `T6` is outdoors in winter, and the airport goes down to -5.0 °C. The location decides.
> 2. Line 1 numbers the runs, line 2 writes each run's length on its rows, and line 3 marks a reading that repeats the one before it in a run of at least 90.
> 3. Convert the reading and compare it with its neighbours. The `T2` block becomes 17.4 to 19.4 °C, between 17.46 and 19.50. The 61.3 becomes 16.3 °C between 19.2 and 19.1, which does not fit.
> 4. Any limit from 43 to 96 removes the same readings in both files. A limit of 30 would also remove a 42-reading run on `RH_8` from a quiet night, which is probably real.
> 5. The rule came from the training file and the comparison with the airport, so it uses nothing from the test file. The weak part is the fill: a winter median stands in for almost a third of the test column.

## Figures

```html figure=files
<svg viewBox="0 0 300 108" role="img" aria-label="One bar for the 2016 readings in time order, split to scale. The training file, 15,782 rows, runs from 11 January to 30 April. The test file, 3,947 rows, follows it from 30 April to 27 May.">
  <style>.files-test { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">training file</text>
  <text class="fig-text" x="8" y="30">15,782 rows</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">test file</text>
  <text class="fig-text" x="292" y="30" text-anchor="end">3,947 rows</text>
  <rect class="fig-box" x="8" y="40" width="227.2" height="20" data-value="15782" data-dim="w"/>
  <rect class="files-test" x="235.2" y="40" width="56.8" height="20" data-value="3947" data-dim="w"/>
  <path class="fig-line" d="M8 60 V68 M235.2 60 V68 M292 60 V68"/>
  <text class="fig-note" x="8" y="82">11 Jan</text>
  <text class="fig-note" x="238.2" y="82" text-anchor="end">30 Apr</text>
  <text class="fig-note" x="292" y="82" text-anchor="end">27 May</text>
  <text class="fig-note" x="8" y="100">2016, one row every 10 minutes</text>
</svg>
```

```html figure=target
<svg viewBox="0 0 300 154" role="img" aria-label="Histogram of the target in the training file, in bins of 50 Wh. The bin from 50 to 99 Wh holds 8,728 of the 15,782 rows. The median is 60 Wh and the mean 98 Wh. A thin tail of rows runs out to the highest value, 1,080 Wh.">
  <style>.target-bar { fill: var(--muted); fill-opacity: 0.55; } .target-mean { stroke: var(--fg); stroke-dasharray: 3 3; }</style>
  <rect class="target-bar" x="33" y="94.9" width="10" height="33.1" data-value="2888" data-dim="h"/>
  <rect class="target-bar" x="45" y="28" width="10" height="100" data-value="8728" data-dim="h"/>
  <rect class="target-bar" x="57" y="103.3" width="10" height="24.7" data-value="2160" data-dim="h"/>
  <rect class="target-bar" x="69" y="123.8" width="10" height="4.2" data-value="369" data-dim="h"/>
  <rect class="target-bar" x="81" y="124.6" width="10" height="3.4" data-value="297" data-dim="h"/>
  <rect class="target-bar" x="93" y="124.3" width="10" height="3.7" data-value="320" data-dim="h"/>
  <rect class="target-bar" x="105" y="124.8" width="10" height="3.2" data-value="277" data-dim="h"/>
  <rect class="target-bar" x="117" y="125.1" width="10" height="2.9" data-value="255" data-dim="h"/>
  <rect class="target-bar" x="129" y="126.3" width="10" height="1.7"/>
  <rect class="target-bar" x="141" y="127.1" width="10" height="0.9"/>
  <rect class="target-bar" x="153" y="127.3" width="10" height="0.7"/>
  <rect class="target-bar" x="165" y="127.4" width="10" height="0.6"/>
  <rect class="target-bar" x="177" y="127.4" width="10" height="0.6"/>
  <rect class="target-bar" x="189" y="127.4" width="10" height="0.6"/>
  <rect class="target-bar" x="201" y="127.4" width="10" height="0.6"/>
  <rect class="target-bar" x="213" y="127.4" width="10" height="0.6"/>
  <rect class="target-bar" x="225" y="127.4" width="10" height="0.6"/>
  <rect class="target-bar" x="237" y="127.4" width="10" height="0.6"/>
  <rect class="target-bar" x="249" y="127.4" width="10" height="0.6"/>
  <rect class="target-bar" x="285" y="127.4" width="10" height="0.6"/>
  <path class="fig-line" d="M32 128 H296 M32.0 128 V132 M152.0 128 V132 M272.0 128 V132"/>
  <text class="fig-note" x="32.0" y="145" text-anchor="middle">0</text>
  <text class="fig-note" x="152.0" y="145" text-anchor="middle">500</text>
  <text class="fig-note" x="272.0" y="145" text-anchor="middle">1,000 Wh</text>
  <path class="fig-line fig-focus" d="M46.4 20 V128"/>
  <path class="fig-line target-mean" d="M55.5 20 V128"/>
  <path class="fig-line" d="M46.4 34 H76 M55.5 54 H76"/>
  <text class="fig-text" x="80" y="38">median 60 Wh</text>
  <text class="fig-text" x="80" y="58">mean 98 Wh</text>
  <text class="fig-note" x="80" y="78">8,728 rows at 50 to 99 Wh</text>
  <path class="fig-line" d="M291.2 124 V106"/>
  <text class="fig-note" x="292" y="100" text-anchor="end">highest 1,080 Wh</text>
  <text class="fig-note" x="116.0" y="114">a thin tail of bursts</text>
</svg>
```

```html figure=range
<svg viewBox="0 0 300 244" role="img" aria-label="Three stretches of 19 readings, each drawn against the band of values allowed for the sensor. T9 in the parents' room reads about 18.4 degrees, then 0.0 three times, then 18.4 again; the allowed band is 10 to 35 degrees. T5 in the bathroom reads about 19 degrees with one reading of 61.3. RH_9 in the parents' room reads about 43 percent with one reading of 112, above the allowed 0 to 100 percent.">
  <style>.range-band { fill: var(--surface); stroke: var(--line); } .range-dot { fill: var(--muted); } .range-bad { fill: var(--accent); stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">T9, parents' room</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">allowed 10 to 35 °C</text>
  <rect class="range-band" x="8" y="47.9" width="284" height="17.1"/>
  <circle class="range-dot" cx="16" cy="59.4" r="2"/>
  <circle class="range-dot" cx="30.9" cy="59.4" r="2"/>
  <circle class="range-dot" cx="45.8" cy="59.4" r="2"/>
  <circle class="range-dot" cx="60.7" cy="59.4" r="2"/>
  <circle class="range-dot" cx="75.6" cy="59.4" r="2"/>
  <circle class="range-dot" cx="90.4" cy="59.4" r="2"/>
  <circle class="range-dot" cx="105.3" cy="59.4" r="2"/>
  <circle class="range-dot" cx="120.2" cy="59.3" r="2"/>
  <circle class="range-bad" cx="135.1" cy="71.9" r="2.6"/>
  <circle class="range-bad" cx="150" cy="71.9" r="2.6"/>
  <circle class="range-bad" cx="164.9" cy="71.9" r="2.6"/>
  <circle class="range-dot" cx="179.8" cy="59.3" r="2"/>
  <circle class="range-dot" cx="194.7" cy="59.3" r="2"/>
  <circle class="range-dot" cx="209.6" cy="59.3" r="2"/>
  <circle class="range-dot" cx="224.4" cy="59.3" r="2"/>
  <circle class="range-dot" cx="239.3" cy="59.3" r="2"/>
  <circle class="range-dot" cx="254.2" cy="59.3" r="2"/>
  <circle class="range-dot" cx="269.1" cy="59.3" r="2"/>
  <circle class="range-dot" cx="284" cy="59.3" r="2"/>
  <text class="fig-text" x="172.9" y="75.9">0.0, three times</text>
  <text class="fig-note" x="8" y="96">T5, bathroom</text>
  <text class="fig-note" x="292" y="96" text-anchor="end">allowed 10 to 35 °C</text>
  <rect class="range-band" x="8" y="127.9" width="284" height="17.1"/>
  <circle class="range-dot" cx="16" cy="138.7" r="2"/>
  <circle class="range-dot" cx="30.9" cy="138.7" r="2"/>
  <circle class="range-dot" cx="45.8" cy="138.7" r="2"/>
  <circle class="range-dot" cx="60.7" cy="138.7" r="2"/>
  <circle class="range-dot" cx="75.6" cy="138.7" r="2"/>
  <circle class="range-dot" cx="90.4" cy="138.7" r="2"/>
  <circle class="range-dot" cx="105.3" cy="138.7" r="2"/>
  <circle class="range-dot" cx="120.2" cy="138.7" r="2"/>
  <circle class="range-dot" cx="135.1" cy="138.8" r="2"/>
  <circle class="range-bad" cx="150" cy="110" r="2.6"/>
  <circle class="range-dot" cx="164.9" cy="138.8" r="2"/>
  <circle class="range-dot" cx="179.8" cy="138.8" r="2"/>
  <circle class="range-dot" cx="194.7" cy="138.8" r="2"/>
  <circle class="range-dot" cx="209.6" cy="138.9" r="2"/>
  <circle class="range-dot" cx="224.4" cy="138.9" r="2"/>
  <circle class="range-dot" cx="239.3" cy="138.9" r="2"/>
  <circle class="range-dot" cx="254.2" cy="138.9" r="2"/>
  <circle class="range-dot" cx="269.1" cy="139" r="2"/>
  <circle class="range-dot" cx="284" cy="139" r="2"/>
  <text class="fig-text" x="158" y="114">61.3 °C, once</text>
  <text class="fig-note" x="8" y="176">RH_9, parents' room</text>
  <text class="fig-note" x="292" y="176" text-anchor="end">allowed 0 to 100 %</text>
  <rect class="range-band" x="8" y="192" width="284" height="40"/>
  <circle class="range-dot" cx="16" cy="215" r="2"/>
  <circle class="range-dot" cx="30.9" cy="215.1" r="2"/>
  <circle class="range-dot" cx="45.8" cy="215.1" r="2"/>
  <circle class="range-dot" cx="60.7" cy="215.2" r="2"/>
  <circle class="range-dot" cx="75.6" cy="215.2" r="2"/>
  <circle class="range-dot" cx="90.4" cy="215.2" r="2"/>
  <circle class="range-dot" cx="105.3" cy="215.1" r="2"/>
  <circle class="range-dot" cx="120.2" cy="215" r="2"/>
  <circle class="range-dot" cx="135.1" cy="214.9" r="2"/>
  <circle class="range-bad" cx="150" cy="187.2" r="2.6"/>
  <circle class="range-dot" cx="164.9" cy="214.9" r="2"/>
  <circle class="range-dot" cx="179.8" cy="214.8" r="2"/>
  <circle class="range-dot" cx="194.7" cy="214.7" r="2"/>
  <circle class="range-dot" cx="209.6" cy="214.5" r="2"/>
  <circle class="range-dot" cx="224.4" cy="214.5" r="2"/>
  <circle class="range-dot" cx="239.3" cy="214.6" r="2"/>
  <circle class="range-dot" cx="254.2" cy="214.6" r="2"/>
  <circle class="range-dot" cx="269.1" cy="214.6" r="2"/>
  <circle class="range-dot" cx="284" cy="214.6" r="2"/>
  <text class="fig-text" x="158" y="191.2">112 %, once</text>
</svg>
```

```html figure=fahrenheit
<svg viewBox="0 0 300 188" role="img" aria-label="The living room temperature T2 on 17 February, every 10 minutes from 06:00 to 18:00. The readings sit near 17.5 degrees, jump to between 63.3 and 67.0 for 36 readings from 09:00 to 14:50, then return to 19.5. Read as Fahrenheit and converted, the 36 readings are 17.4 to 19.4 degrees Celsius and join the readings on either side.">
  <style>.fahrenheit-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.3; } .fahrenheit-dot { fill: var(--muted); } .fahrenheit-bad { fill: var(--accent); } .fahrenheit-fix { fill: var(--bg); stroke: var(--accent); } .fahrenheit-ghost { fill: none; stroke: none; }</style>
  <path class="fahrenheit-grid" d="M40 142.7 H292"/>
  <text class="fig-note" x="34" y="146.7" text-anchor="end">20</text>
  <path class="fahrenheit-grid" d="M40 100 H292"/>
  <text class="fig-note" x="34" y="104" text-anchor="end">40</text>
  <path class="fahrenheit-grid" d="M40 57.3 H292"/>
  <text class="fig-note" x="34" y="61.3" text-anchor="end">60</text>
  <text class="fig-note" x="8" y="12">T2, living room, °C</text>
  <circle class="fahrenheit-dot" cx="40" cy="147.4" r="1.6"/>
  <circle class="fahrenheit-dot" cx="43.5" cy="147.4" r="1.6"/>
  <circle class="fahrenheit-dot" cx="47" cy="147.4" r="1.6"/>
  <circle class="fahrenheit-dot" cx="50.5" cy="147.6" r="1.6"/>
  <circle class="fahrenheit-dot" cx="54" cy="147.6" r="1.6"/>
  <circle class="fahrenheit-dot" cx="57.5" cy="147.6" r="1.6"/>
  <circle class="fahrenheit-dot" cx="61" cy="147.6" r="1.6"/>
  <circle class="fahrenheit-dot" cx="64.5" cy="147.8" r="1.6"/>
  <circle class="fahrenheit-dot" cx="68" cy="147.8" r="1.6"/>
  <circle class="fahrenheit-dot" cx="71.5" cy="148" r="1.6"/>
  <circle class="fahrenheit-dot" cx="75" cy="148" r="1.6"/>
  <circle class="fahrenheit-dot" cx="78.5" cy="148" r="1.6"/>
  <circle class="fahrenheit-dot" cx="82" cy="148" r="1.6"/>
  <circle class="fahrenheit-dot" cx="85.5" cy="148" r="1.6"/>
  <circle class="fahrenheit-dot" cx="89" cy="148.2" r="1.6"/>
  <circle class="fahrenheit-dot" cx="92.5" cy="148.1" r="1.6"/>
  <circle class="fahrenheit-dot" cx="96" cy="148.2" r="1.6"/>
  <circle class="fahrenheit-dot" cx="99.5" cy="148.1" r="1.6"/>
  <circle class="fahrenheit-bad" cx="103" cy="50.3" r="2"/>
  <circle class="fahrenheit-fix" cx="103" cy="148.2" r="2"/>
  <circle class="fahrenheit-bad" cx="106.5" cy="50.3" r="2"/>
  <circle class="fahrenheit-fix" cx="106.5" cy="148.2" r="2"/>
  <circle class="fahrenheit-bad" cx="110" cy="50.3" r="2"/>
  <circle class="fahrenheit-fix" cx="110" cy="148.2" r="2"/>
  <circle class="fahrenheit-bad" cx="113.5" cy="49.9" r="2"/>
  <circle class="fahrenheit-fix" cx="113.5" cy="148" r="2"/>
  <circle class="fahrenheit-bad" cx="117" cy="49.9" r="2"/>
  <circle class="fahrenheit-fix" cx="117" cy="148" r="2"/>
  <circle class="fahrenheit-bad" cx="120.5" cy="49.7" r="2"/>
  <circle class="fahrenheit-fix" cx="120.5" cy="147.9" r="2"/>
  <circle class="fahrenheit-bad" cx="124" cy="49.2" r="2"/>
  <circle class="fahrenheit-fix" cx="124" cy="147.6" r="2"/>
  <circle class="fahrenheit-bad" cx="127.5" cy="48.6" r="2"/>
  <circle class="fahrenheit-fix" cx="127.5" cy="147.3" r="2"/>
  <circle class="fahrenheit-bad" cx="131" cy="47.9" r="2"/>
  <circle class="fahrenheit-fix" cx="131" cy="146.9" r="2"/>
  <circle class="fahrenheit-bad" cx="134.5" cy="47.1" r="2"/>
  <circle class="fahrenheit-fix" cx="134.5" cy="146.4" r="2"/>
  <circle class="fahrenheit-bad" cx="138" cy="46.7" r="2"/>
  <circle class="fahrenheit-fix" cx="138" cy="146.2" r="2"/>
  <circle class="fahrenheit-bad" cx="141.5" cy="45.9" r="2"/>
  <circle class="fahrenheit-fix" cx="141.5" cy="145.8" r="2"/>
  <circle class="fahrenheit-bad" cx="145" cy="45.5" r="2"/>
  <circle class="fahrenheit-fix" cx="145" cy="145.6" r="2"/>
  <circle class="fahrenheit-bad" cx="148.5" cy="45" r="2"/>
  <circle class="fahrenheit-fix" cx="148.5" cy="145.3" r="2"/>
  <circle class="fahrenheit-bad" cx="152" cy="44.8" r="2"/>
  <circle class="fahrenheit-fix" cx="152" cy="145.2" r="2"/>
  <circle class="fahrenheit-bad" cx="155.5" cy="44.3" r="2"/>
  <circle class="fahrenheit-fix" cx="155.5" cy="144.9" r="2"/>
  <circle class="fahrenheit-bad" cx="159" cy="44" r="2"/>
  <circle class="fahrenheit-fix" cx="159" cy="144.7" r="2"/>
  <circle class="fahrenheit-bad" cx="162.5" cy="43.7" r="2"/>
  <circle class="fahrenheit-fix" cx="162.5" cy="144.6" r="2"/>
  <circle class="fahrenheit-bad" cx="166" cy="43.7" r="2"/>
  <circle class="fahrenheit-fix" cx="166" cy="144.6" r="2"/>
  <circle class="fahrenheit-bad" cx="169.5" cy="43.7" r="2"/>
  <circle class="fahrenheit-fix" cx="169.5" cy="144.6" r="2"/>
  <circle class="fahrenheit-bad" cx="173" cy="43.7" r="2"/>
  <circle class="fahrenheit-fix" cx="173" cy="144.6" r="2"/>
  <circle class="fahrenheit-bad" cx="176.5" cy="43.7" r="2"/>
  <circle class="fahrenheit-fix" cx="176.5" cy="144.6" r="2"/>
  <circle class="fahrenheit-bad" cx="180" cy="43.3" r="2"/>
  <circle class="fahrenheit-fix" cx="180" cy="144.4" r="2"/>
  <circle class="fahrenheit-bad" cx="183.5" cy="43.3" r="2"/>
  <circle class="fahrenheit-fix" cx="183.5" cy="144.4" r="2"/>
  <circle class="fahrenheit-bad" cx="187" cy="43.3" r="2"/>
  <circle class="fahrenheit-fix" cx="187" cy="144.4" r="2"/>
  <circle class="fahrenheit-bad" cx="190.5" cy="43.3" r="2"/>
  <circle class="fahrenheit-fix" cx="190.5" cy="144.4" r="2"/>
  <circle class="fahrenheit-bad" cx="194" cy="43.3" r="2"/>
  <circle class="fahrenheit-fix" cx="194" cy="144.4" r="2"/>
  <circle class="fahrenheit-bad" cx="197.5" cy="43.3" r="2"/>
  <circle class="fahrenheit-fix" cx="197.5" cy="144.4" r="2"/>
  <circle class="fahrenheit-bad" cx="201" cy="43.1" r="2"/>
  <circle class="fahrenheit-fix" cx="201" cy="144.2" r="2"/>
  <circle class="fahrenheit-bad" cx="204.5" cy="43" r="2"/>
  <circle class="fahrenheit-fix" cx="204.5" cy="144.2" r="2"/>
  <circle class="fahrenheit-bad" cx="208" cy="43" r="2"/>
  <circle class="fahrenheit-fix" cx="208" cy="144.2" r="2"/>
  <circle class="fahrenheit-bad" cx="211.5" cy="43" r="2"/>
  <circle class="fahrenheit-fix" cx="211.5" cy="144.2" r="2"/>
  <circle class="fahrenheit-bad" cx="215" cy="43" r="2"/>
  <circle class="fahrenheit-fix" cx="215" cy="144.2" r="2"/>
  <circle class="fahrenheit-bad" cx="218.5" cy="42.6" r="2"/>
  <circle class="fahrenheit-fix" cx="218.5" cy="144" r="2"/>
  <circle class="fahrenheit-bad" cx="222" cy="42.6" r="2"/>
  <circle class="fahrenheit-fix" cx="222" cy="144" r="2"/>
  <circle class="fahrenheit-bad" cx="225.5" cy="42.5" r="2"/>
  <circle class="fahrenheit-fix" cx="225.5" cy="143.9" r="2"/>
  <circle class="fahrenheit-dot" cx="229" cy="143.7" r="1.6"/>
  <circle class="fahrenheit-dot" cx="232.5" cy="143.7" r="1.6"/>
  <circle class="fahrenheit-dot" cx="236" cy="143.7" r="1.6"/>
  <circle class="fahrenheit-dot" cx="239.5" cy="143.6" r="1.6"/>
  <circle class="fahrenheit-dot" cx="243" cy="143.7" r="1.6"/>
  <circle class="fahrenheit-dot" cx="246.5" cy="143.7" r="1.6"/>
  <circle class="fahrenheit-dot" cx="250" cy="143.7" r="1.6"/>
  <circle class="fahrenheit-dot" cx="253.5" cy="144" r="1.6"/>
  <circle class="fahrenheit-dot" cx="257" cy="144.1" r="1.6"/>
  <circle class="fahrenheit-dot" cx="260.5" cy="144.2" r="1.6"/>
  <circle class="fahrenheit-dot" cx="264" cy="144.3" r="1.6"/>
  <circle class="fahrenheit-dot" cx="267.5" cy="144.4" r="1.6"/>
  <circle class="fahrenheit-dot" cx="271" cy="144.4" r="1.6"/>
  <circle class="fahrenheit-dot" cx="274.5" cy="144.4" r="1.6"/>
  <circle class="fahrenheit-dot" cx="278" cy="144.6" r="1.6"/>
  <circle class="fahrenheit-dot" cx="281.5" cy="144.6" r="1.6"/>
  <circle class="fahrenheit-dot" cx="285" cy="144.6" r="1.6"/>
  <circle class="fahrenheit-dot" cx="288.5" cy="144.7" r="1.6"/>
  <circle class="fahrenheit-dot" cx="292" cy="144.6" r="1.6"/>
  <text class="fig-text" x="164.2" y="34.4" text-anchor="middle">as recorded</text>
  <defs><marker id="fahrenheit-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <path class="fig-line" d="M164.2 53.1 V137.3" marker-end="url(#fahrenheit-head)" data-to="fahrenheit-target"/>
  <rect id="fahrenheit-target" class="fahrenheit-ghost" x="100" y="137.3" width="128.5" height="16"/>
  <text class="fig-note" x="170.2" y="91.5">read as °F</text>
  <text class="fig-text" x="164.2" y="166.3" text-anchor="middle">17.4 to 19.4 °C</text>
  <path class="fig-line" d="M103 164 V168 M225.5 164 V168"/>
  <text class="fig-note" x="103" y="181" text-anchor="middle">09:00</text>
  <text class="fig-note" x="225.5" y="181" text-anchor="middle">14:50</text>
  <text class="fig-note" x="292" y="12" text-anchor="end">17 February</text>
</svg>
```

```html figure=floor
<svg viewBox="0 0 300 186" role="img" aria-label="Four days in April, 19 to 22. The airport humidity RH_out, a dashed line, moves between about 31 and 95 percent. The outdoor sensor RH_6 falls each day and then lies flat at exactly 1.0 percent for hours each afternoon, while the airport reads between 31 and 64 percent.">
  <style>.floor-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.3; } .floor-out { stroke-dasharray: 4 3; } .floor-flat { fill: none; stroke: var(--accent); stroke-width: 3; stroke-linecap: round; }</style>
  <path class="floor-grid" d="M36 84 H292"/>
  <path class="floor-grid" d="M36 26 H292"/>
  <text class="fig-note" x="30" y="146" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="88" text-anchor="end">50</text>
  <text class="fig-note" x="30" y="30" text-anchor="end">100</text>
  <text class="fig-note" x="8" y="12">relative humidity, %</text>
  <polyline class="fig-line floor-out" points="36,56.2 36.4,56.5 36.9,56.9 37.3,57.3 37.8,57.7 38.2,58.1 38.7,58.5 39.1,57.5 39.6,56.5 40,55.6 40.4,54.6 40.9,53.6 41.3,52.7 41.8,51.7 42.2,50.7 42.7,49.8 43.1,48.8 43.6,47.8 44,46.9 44.4,45.1 44.9,43.4 45.3,41.7 45.8,39.9 46.2,38.2 46.7,36.4 47.1,35.9 47.6,35.3 48,34.7 48.4,34.1 48.9,33.5 49.3,33 49.8,33 50.2,33 50.7,33 51.1,33 51.6,33 52,33 52.4,32.8 52.9,32.6 53.3,32.4 53.8,32.2 54.2,32 54.7,31.8 55.1,31.8 55.6,31.8 56,31.8 56.4,31.8 56.9,31.8 57.3,31.8 57.8,32.4 58.2,33 58.7,33.5 59.1,34.1 59.6,34.7 60,35.3 60.4,36.6 60.9,38 61.3,39.3 61.8,40.7 62.2,42 62.7,43.4 63.1,44.8 63.6,46.1 64,47.5 64.4,48.8 64.9,50.2 65.3,51.5 65.8,54.2 66.2,56.9 66.7,59.6 67.1,62.3 67.6,65.1 68,67.8 68.4,68.5 68.9,69.3 69.3,70.1 69.8,70.9 70.2,71.6 70.7,72.4 71.1,72.6 71.6,72.8 72,73 72.4,73.2 72.9,73.4 73.3,73.6 73.8,74.5 74.2,75.5 74.7,76.5 75.1,77.4 75.6,78.4 76,79.4 76.4,79 76.9,78.6 77.3,78.2 77.8,77.8 78.2,77.4 78.7,77 79.1,77 79.6,77 80,77 80.4,77 80.9,77 81.3,77 81.8,77.8 82.2,78.6 82.7,79.4 83.1,80.1 83.6,80.9 84,81.7 84.4,82.1 84.9,82.5 85.3,82.8 85.8,83.2 86.2,83.6 86.7,84 87.1,82.1 87.6,80.1 88,78.2 88.4,76.3 88.9,74.3 89.3,72.4 89.8,70.3 90.2,68.1 90.7,66 91.1,63.9 91.6,61.8 92,59.6 92.4,58.1 92.9,56.5 93.3,55 93.8,53.5 94.2,51.9 94.7,50.4 95.1,50.4 95.6,50.4 96,50.4 96.4,50.4 96.9,50.4 97.3,50.4 97.8,49.6 98.2,48.8 98.7,48 99.1,47.3 99.6,46.5 100,45.7 100.4,44.8 100.9,43.8 101.3,42.8 101.8,41.9 102.2,40.9 102.7,39.9 103.1,40.9 103.6,41.9 104,42.8 104.4,43.8 104.9,44.8 105.3,45.7 105.8,44.8 106.2,43.8 106.7,42.8 107.1,41.9 107.6,40.9 108,39.9 108.4,39.9 108.9,39.9 109.3,39.9 109.8,39.9 110.2,39.9 110.7,39.9 111.1,39.9 111.6,39.9 112,39.9 112.4,39.9 112.9,39.9 113.3,39.9 113.8,39.9 114.2,39.9 114.7,39.9 115.1,39.9 115.6,39.9 116,39.9 116.4,39 116.9,38 117.3,37 117.8,36.1 118.2,35.1 118.7,34.1 119.1,34.5 119.6,34.9 120,35.3 120.4,35.7 120.9,36.1 121.3,36.4 121.8,38.2 122.2,39.9 122.7,41.7 123.1,43.4 123.6,45.1 124,46.9 124.4,48.8 124.9,50.7 125.3,52.7 125.8,54.6 126.2,56.5 126.7,58.5 127.1,59.8 127.6,61.2 128,62.5 128.4,63.9 128.9,65.2 129.3,66.6 129.8,68.3 130.2,70.1 130.7,71.8 131.1,73.6 131.6,75.3 132,77 132.4,77 132.9,77 133.3,77 133.8,77 134.2,77 134.7,77 135.1,78.4 135.6,79.7 136,81.1 136.4,82.5 136.9,83.8 137.3,85.2 137.8,87.5 138.2,89.8 138.7,92.1 139.1,94.4 139.6,96.8 140,99.1 140.4,98.5 140.9,97.9 141.3,97.3 141.8,96.8 142.2,96.2 142.7,95.6 143.1,97.3 143.6,99.1 144,100.8 144.4,102.6 144.9,104.3 145.3,106 145.8,105.8 146.2,105.7 146.7,105.5 147.1,105.3 147.6,105.1 148,104.9 148.4,104.1 148.9,103.3 149.3,102.6 149.8,101.8 150.2,101 150.7,100.2 151.1,98.1 151.6,96 152,93.9 152.4,91.7 152.9,89.6 153.3,87.5 153.8,85.4 154.2,83.2 154.7,81.1 155.1,79 155.6,76.8 156,74.7 156.4,75.1 156.9,75.5 157.3,75.9 157.8,76.3 158.2,76.7 158.7,77 159.1,76.3 159.6,75.5 160,74.7 160.4,73.9 160.9,73.2 161.3,72.4 161.8,71.6 162.2,70.9 162.7,70.1 163.1,69.3 163.6,68.5 164,67.8 164.4,67.2 164.9,66.6 165.3,66 165.8,65.4 166.2,64.9 166.7,64.3 167.1,63.3 167.6,62.3 168,61.4 168.4,60.4 168.9,59.4 169.3,58.5 169.8,58.7 170.2,58.9 170.7,59.1 171.1,59.3 171.6,59.4 172,59.6 172.4,59.4 172.9,59.3 173.3,59.1 173.8,58.9 174.2,58.7 174.7,58.5 175.1,57.7 175.6,56.9 176,56.2 176.4,55.4 176.9,54.6 177.3,53.8 177.8,52.7 178.2,51.5 178.7,50.4 179.1,49.2 179.6,48 180,46.9 180.4,47.1 180.9,47.3 181.3,47.5 181.8,47.7 182.2,47.8 182.7,48 183.1,48.4 183.6,48.8 184,49.2 184.4,49.6 184.9,50 185.3,50.4 185.8,52.1 186.2,53.8 186.7,55.6 187.1,57.3 187.6,59.1 188,60.8 188.4,61.4 188.9,62 189.3,62.5 189.8,63.1 190.2,63.7 190.7,64.3 191.1,66.2 191.6,68.1 192,70.1 192.4,72 192.9,73.9 193.3,75.9 193.8,75.7 194.2,75.5 194.7,75.3 195.1,75.1 195.6,74.9 196,74.7 196.4,77.4 196.9,80.1 197.3,82.8 197.8,85.5 198.2,88.3 198.7,91 199.1,91.7 199.6,92.5 200,93.3 200.4,94.1 200.9,94.8 201.3,95.6 201.8,95.6 202.2,95.6 202.7,95.6 203.1,95.6 203.6,95.6 204,95.6 204.4,96.4 204.9,97.1 205.3,97.9 205.8,98.7 206.2,99.5 206.7,100.2 207.1,100 207.6,99.9 208,99.7 208.4,99.5 208.9,99.3 209.3,99.1 209.8,97.5 210.2,96 210.7,94.4 211.1,92.9 211.6,91.3 212,89.8 212.4,89.2 212.9,88.6 213.3,88.1 213.8,87.5 214.2,86.9 214.7,86.3 215.1,84.8 215.6,83.2 216,81.7 216.4,80.1 216.9,78.6 217.3,77 217.8,76.3 218.2,75.5 218.7,74.7 219.1,73.9 219.6,73.2 220,72.4 220.4,73.4 220.9,74.3 221.3,75.3 221.8,76.3 222.2,77.2 222.7,78.2 223.1,77 223.6,75.9 224,74.7 224.4,73.6 224.9,72.4 225.3,71.2 225.8,71 226.2,70.9 226.7,70.7 227.1,70.5 227.6,70.3 228,70.1 228.4,70.1 228.9,70.1 229.3,70.1 229.8,70.1 230.2,70.1 230.7,70.1 231.1,68 231.6,65.8 232,63.7 232.4,61.6 232.9,59.4 233.3,57.3 233.8,58.9 234.2,60.4 234.7,62 235.1,63.5 235.6,65.1 236,66.6 236.4,66.8 236.9,67 237.3,67.2 237.8,67.4 238.2,67.6 238.7,67.8 239.1,67 239.6,66.2 240,65.4 240.4,64.7 240.9,63.9 241.3,63.1 241.8,62 242.2,60.8 242.7,59.6 243.1,58.5 243.6,57.3 244,56.2 244.4,55.2 244.9,54.2 245.3,53.3 245.8,52.3 246.2,51.3 246.7,50.4 247.1,49.8 247.6,49.2 248,48.6 248.4,48 248.9,47.5 249.3,46.9 249.8,48.4 250.2,50 250.7,51.5 251.1,53.1 251.6,54.6 252,56.2 252.4,57.5 252.9,58.9 253.3,60.2 253.8,61.6 254.2,62.9 254.7,64.3 255.1,64.5 255.6,64.7 256,64.9 256.4,65.1 256.9,65.2 257.3,65.4 257.8,64.7 258.2,63.9 258.7,63.1 259.1,62.3 259.6,61.6 260,60.8 260.4,61.6 260.9,62.3 261.3,63.1 261.8,63.9 262.2,64.7 262.7,65.4 263.1,66.4 263.6,67.4 264,68.3 264.4,69.3 264.9,70.3 265.3,71.2 265.8,72.6 266.2,73.9 266.7,75.3 267.1,76.7 267.6,78 268,79.4 268.4,78.2 268.9,77 269.3,75.9 269.8,74.7 270.2,73.6 270.7,72.4 271.1,73 271.6,73.6 272,74.1 272.4,74.7 272.9,75.3 273.3,75.9 273.8,75.9 274.2,75.9 274.7,75.9 275.1,75.9 275.6,75.9 276,75.9 276.4,75.7 276.9,75.5 277.3,75.3 277.8,75.1 278.2,74.9 278.7,74.7 279.1,74.1 279.6,73.6 280,73 280.4,72.4 280.9,71.8 281.3,71.2 281.8,70.3 282.2,69.3 282.7,68.3 283.1,67.4 283.6,66.4 284,65.4 284.4,64.5 284.9,63.5 285.3,62.5 285.8,61.6 286.2,60.6 286.7,59.6 287.1,59.3 287.6,58.9 288,58.5 288.4,58.1 288.9,57.7 289.3,57.3 289.8,57.7 290.2,58.1 290.7,58.5 291.1,58.9 291.6,59.3 292,59.6"/>
  <polyline class="fig-line" points="36,119.9 36.4,119.7 36.9,119.3 37.3,119.3 37.8,119 38.2,118.5 38.7,117.8 39.1,117.1 39.6,115.7 40,114.6 40.4,113.2 40.9,111.9 41.3,110.6 41.8,109.8 42.2,108.5 42.7,107.3 43.1,106.4 43.6,104.8 44,104 44.4,102.7 44.9,101.2 45.3,98.8 45.8,97.3 46.2,95.3 46.7,94 47.1,92.9 47.6,92.2 48,91.7 48.4,90.9 48.9,89.6 49.3,89 49.8,88.7 50.2,88 50.7,87.4 51.1,87.1 51.6,86.8 52,86.7 52.4,86.3 52.9,86.1 53.3,85.4 53.8,85 54.2,84.9 54.7,84.8 55.1,84.6 55.6,84.6 56,84.7 56.4,85 56.9,85.4 57.3,86.2 57.8,88.6 58.2,90.7 58.7,93.6 59.1,97.3 59.6,101.4 60,104.8 60.4,111.1 60.9,113 61.3,116.5 61.8,118.4 62.2,122.9 62.7,123.4 63.1,124.7 63.6,125.4 64,125.8 64.4,129.1 64.9,131.4 65.3,133.9 65.8,135.7 66.2,138.6 66.7,137.9 67.1,138.8 67.6,139.6 68,140.5 68.4,138.3 68.9,138.3 69.3,138.4 69.8,138.4 70.2,139.4 70.7,138.6 71.1,138.5 71.6,139.4 72,139.9 72.4,140.5 72.9,140.8 73.3,140.8 73.8,140.8 74.2,140.8 74.7,140.8 75.1,140.8 75.6,140.8 76,140.8 76.4,140.8 76.9,140.8 77.3,140.8 77.8,140.8 78.2,140.8 78.7,140.8 79.1,140.8 79.6,140.8 80,140.8 80.4,140.8 80.9,140.8 81.3,140.8 81.8,140.8 82.2,140.8 82.7,140.8 83.1,140.8 83.6,140.8 84,140.8 84.4,140.8 84.9,140.8 85.3,140.8 85.8,140.8 86.2,140.5 86.7,139.4 87.1,138.4 87.6,137.1 88,136 88.4,134.8 88.9,133.5 89.3,131.8 89.8,130.1 90.2,128 90.7,126.6 91.1,125 91.6,123.2 92,121.9 92.4,120.3 92.9,118.7 93.3,115.8 93.8,113.5 94.2,110.5 94.7,108.5 95.1,106.7 95.6,105 96,103.4 96.4,102.6 96.9,101.7 97.3,100.8 97.8,99.5 98.2,98.3 98.7,98 99.1,97.4 99.6,97.3 100,96.6 100.4,94.9 100.9,94.1 101.3,93.7 101.8,93.2 102.2,92.9 102.7,93.1 103.1,92.4 103.6,92.9 104,92.3 104.4,92.4 104.9,91.9 105.3,91.7 105.8,90.9 106.2,91.8 106.7,89.9 107.1,89.8 107.6,89.8 108,89.9 108.4,89.5 108.9,89.7 109.3,89.2 109.8,88.5 110.2,87.4 110.7,87.8 111.1,87.3 111.6,86.6 112,87.7 112.4,87.5 112.9,87.3 113.3,86.8 113.8,86.5 114.2,87.1 114.7,87.6 115.1,87.5 115.6,86.9 116,85.9 116.4,85.2 116.9,84.8 117.3,84.6 117.8,83.8 118.2,82.6 118.7,81.8 119.1,81 119.6,80.1 120,79.3 120.4,78.9 120.9,78.6 121.3,77.9 121.8,78.3 122.2,81.5 122.7,89.9 123.1,99.6 123.6,104.8 124,109.4 124.4,112.2 124.9,115.7 125.3,120.5 125.8,122.8 126.2,125.6 126.7,128.3 127.1,130.1 127.6,132.3 128,133 128.4,134.3 128.9,134.4 129.3,135.6 129.8,136.6 130.2,136.6 130.7,137.4 131.1,137.7 131.6,137.7 132,138.1 132.4,139.2 132.9,140.3 133.3,140.7 133.8,140.8 134.2,140.8 134.7,140.8 135.1,140.8 135.6,140.8 136,140.8 136.4,140.8 136.9,140.8 137.3,140.8 137.8,140.8 138.2,140.8 138.7,140.8 139.1,140.8 139.6,140.8 140,140.8 140.4,140.8 140.9,140.8 141.3,140.8 141.8,140.8 142.2,140.8 142.7,140.8 143.1,140.8 143.6,140.8 144,140.8 144.4,140.8 144.9,140.8 145.3,140.8 145.8,140.8 146.2,140.8 146.7,140.8 147.1,140.8 147.6,140.8 148,140.8 148.4,140.8 148.9,140.8 149.3,140.8 149.8,140.8 150.2,140.8 150.7,140.8 151.1,140.8 151.6,140.8 152,140.8 152.4,140.8 152.9,140.8 153.3,140.8 153.8,140.8 154.2,140.3 154.7,139.5 155.1,139.2 155.6,138.8 156,137.7 156.4,137.4 156.9,136.7 157.3,136 157.8,135.5 158.2,134.3 158.7,133.6 159.1,133.3 159.6,132.6 160,131.6 160.4,131.1 160.9,130.7 161.3,130.3 161.8,129.7 162.2,129.2 162.7,129 163.1,128.4 163.6,128 164,127.3 164.4,126.4 164.9,125.8 165.3,125.2 165.8,123.8 166.2,122.4 166.7,120.7 167.1,120.4 167.6,119.9 168,119.2 168.4,119 168.9,118.2 169.3,118.1 169.8,118.5 170.2,117.6 170.7,116.1 171.1,115.1 171.6,115 172,113.8 172.4,113.1 172.9,112.3 173.3,112.2 173.8,111.2 174.2,109.5 174.7,109 175.1,109.1 175.6,107 176,106.1 176.4,103.8 176.9,102.3 177.3,101.6 177.8,101.9 178.2,101.2 178.7,100.6 179.1,100.8 179.6,100.9 180,100.7 180.4,100.4 180.9,100.3 181.3,100.2 181.8,100.4 182.2,101.3 182.7,102 183.1,103 183.6,103.7 184,104.6 184.4,106.4 184.9,108.4 185.3,110.6 185.8,113.5 186.2,118.1 186.7,121.3 187.1,122.4 187.6,124.2 188,126.7 188.4,131.1 188.9,132.3 189.3,134.1 189.8,134.2 190.2,134.2 190.7,134.9 191.1,136 191.6,136.8 192,138 192.4,138.1 192.9,139.5 193.3,140.3 193.8,140.8 194.2,140.8 194.7,140.8 195.1,140.8 195.6,140.8 196,140.8 196.4,140.8 196.9,140.8 197.3,140.8 197.8,140.8 198.2,140.8 198.7,140.8 199.1,140.8 199.6,140.8 200,140.8 200.4,140.8 200.9,140.8 201.3,140.8 201.8,140.8 202.2,140.8 202.7,140.8 203.1,140.8 203.6,140.8 204,140.8 204.4,140.8 204.9,140.8 205.3,140.8 205.8,140.8 206.2,140.8 206.7,140.8 207.1,140.8 207.6,140.8 208,140.8 208.4,140.8 208.9,140.8 209.3,140.8 209.8,140.8 210.2,140.8 210.7,140.8 211.1,140.8 211.6,140.8 212,140.8 212.4,140.8 212.9,140.8 213.3,140.8 213.8,140.8 214.2,140.8 214.7,140.8 215.1,140.8 215.6,140.8 216,140.8 216.4,140.8 216.9,140.8 217.3,140.8 217.8,140.8 218.2,140.8 218.7,140.8 219.1,140.8 219.6,140.8 220,140.8 220.4,140.8 220.9,140.5 221.3,139.6 221.8,139.5 222.2,139.3 222.7,139 223.1,138 223.6,136.4 224,135.3 224.4,134.9 224.9,135.1 225.3,135.1 225.8,134.8 226.2,134.4 226.7,133.6 227.1,133.4 227.6,132.5 228,131.6 228.4,130.8 228.9,130.3 229.3,130.3 229.8,129.7 230.2,129.3 230.7,129.1 231.1,129.4 231.6,129.6 232,129.6 232.4,129.6 232.9,129.5 233.3,129.9 233.8,130.2 234.2,130.6 234.7,130.7 235.1,130.4 235.6,130.3 236,130.4 236.4,130.4 236.9,130.5 237.3,130.4 237.8,130.3 238.2,130 238.7,129.7 239.1,129 239.6,128.1 240,127.3 240.4,126.5 240.9,125.5 241.3,123.8 241.8,122.5 242.2,121.1 242.7,119.5 243.1,116.9 243.6,115 244,113 244.4,111.8 244.9,110.8 245.3,110.3 245.8,110.2 246.2,110.4 246.7,110.9 247.1,111.8 247.6,112.9 248,113.9 248.4,114.6 248.9,115.5 249.3,116.6 249.8,117.3 250.2,119.1 250.7,122.9 251.1,125.2 251.6,128.2 252,130 252.4,130.1 252.9,130.7 253.3,131.2 253.8,132.2 254.2,133.5 254.7,134.4 255.1,135.2 255.6,136.7 256,136.8 256.4,137 256.9,136.6 257.3,136.2 257.8,136.4 258.2,136.5 258.7,136.2 259.1,136.1 259.6,136.9 260,137.3 260.4,137.6 260.9,138.2 261.3,137.3 261.8,137.5 262.2,138.7 262.7,137.9 263.1,140 263.6,140.8 264,140.8 264.4,140.8 264.9,140.8 265.3,140.8 265.8,140.8 266.2,140.8 266.7,140.8 267.1,140.8 267.6,140.8 268,140.8 268.4,140.8 268.9,140.8 269.3,140.8 269.8,140.8 270.2,140.8 270.7,140.8 271.1,140.6 271.6,140.8 272,140.8 272.4,140.8 272.9,140.8 273.3,140.4 273.8,140.1 274.2,139 274.7,138.6 275.1,138.3 275.6,138.1 276,137.9 276.4,137.4 276.9,136.7 277.3,136.3 277.8,135.3 278.2,134.7 278.7,134 279.1,133.4 279.6,132.8 280,132 280.4,130.8 280.9,129.9 281.3,129.3 281.8,128.9 282.2,128.6 282.7,128.6 283.1,128.5 283.6,127.8 284,126.6 284.4,124.9 284.9,124 285.3,123.2 285.8,122 286.2,120.3 286.7,119.7 287.1,119.2 287.6,118.8 288,117.5 288.4,117.3 288.9,117.4 289.3,117 289.8,116.9 290.2,116.4 290.7,114.1 291.1,109.6 291.6,106.1 292,100.2"/>
  <path class="floor-flat" d="M72.9 140.8 H85.8"/>
  <path class="floor-flat" d="M133.8 140.8 H153.3"/>
  <path class="floor-flat" d="M194.2 140.8 H220.4"/>
  <path class="floor-flat" d="M263.6 140.8 H270.7"/>
  <path class="floor-flat" d="M271.6 140.8 H272.9"/>
  <path class="fig-line" d="M36 161 V165"/>
  <text class="fig-note" x="68" y="177" text-anchor="middle">19 Apr</text>
  <path class="fig-line" d="M100 161 V165"/>
  <text class="fig-note" x="132" y="177" text-anchor="middle">20 Apr</text>
  <path class="fig-line" d="M164 161 V165"/>
  <text class="fig-note" x="196" y="177" text-anchor="middle">21 Apr</text>
  <path class="fig-line" d="M228 161 V165"/>
  <text class="fig-note" x="260" y="177" text-anchor="middle">22 Apr</text>
  <path class="fig-line" d="M292 161 V165"/>
  <text class="fig-note" x="292" y="12" text-anchor="end">RH_out, airport</text>
  <text class="fig-note" x="109" y="130.4" text-anchor="middle">RH_6</text>
  <text class="fig-text" x="209" y="155" text-anchor="middle">RH_6 at 1.0 %</text>
</svg>
```

```html figure=frozen
<svg viewBox="0 0 300 156" role="img" aria-label="Kitchen humidity RH_1 and living room humidity RH_2 from 06:00 on 8 March to 12:00 on 9 March. RH_2, a dashed line, keeps moving between about 36 and 45 percent. RH_1 moves until 13:00 on 8 March, then is a flat line at 38.13 percent for 96 readings, 16 hours, until 04:50 on 9 March, then moves again.">
  <style>.frozen-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.3; } .frozen-other { stroke-dasharray: 4 3; } .frozen-flat { fill: none; stroke: var(--accent); stroke-width: 3; stroke-linecap: round; }</style>
  <text class="fig-note" x="30" y="122.5" text-anchor="end">36</text>
  <path class="frozen-grid" d="M36 80.7 H292"/>
  <text class="fig-note" x="30" y="84.7" text-anchor="end">40</text>
  <path class="frozen-grid" d="M36 42.9 H292"/>
  <text class="fig-note" x="30" y="46.9" text-anchor="end">44</text>
  <text class="fig-note" x="8" y="12">relative humidity, %</text>
  <polyline class="fig-line frozen-other" points="36,71.6 37.4,71.6 38.8,71.3 40.3,71.3 41.7,71.3 43.1,71.3 44.5,70.4 46,70.4 47.4,69.4 48.8,69.4 50.2,69.7 51.6,70.4 53.1,72.6 54.5,73.8 55.9,75.1 57.3,76 58.8,77.6 60.2,77.6 61.6,80.1 63,83 64.4,84.3 65.9,84.6 67.3,83.3 68.7,81.1 70.1,79.9 71.6,80.5 73,84.2 74.4,89.2 75.8,99.4 77.2,112.6 78.7,113.8 80.1,112.6 81.5,111.9 82.9,108.5 84.4,106.1 85.8,103.8 87.2,102.8 88.6,103.5 90,105.3 91.5,106 92.9,106.6 94.3,107.2 95.7,108.8 97.2,110.7 98.6,111.1 100,110.4 101.4,108.8 102.8,107.5 104.3,104.4 105.7,101.2 107.1,98.8 108.5,97.5 110,96.5 111.4,95.4 112.8,95.2 114.2,96.9 115.6,96.9 117.1,97.7 118.5,98.4 119.9,99.6 121.3,99.6 122.8,99.6 124.2,100.3 125.6,100.9 127,101.6 128.4,102.8 129.9,103.5 131.3,102.8 132.7,103 134.1,102.8 135.6,102.8 137,103.5 138.4,103 139.8,103.5 141.2,102.2 142.7,99.7 144.1,94.9 145.5,88.6 146.9,53.9 148.4,33.1 149.8,40.7 151.2,50.2 152.6,56.8 154,61.8 155.5,63.8 156.9,65.1 158.3,66.3 159.7,68.8 161.2,70.7 162.6,71.9 164,72.3 165.4,69 166.8,67.2 168.3,66.9 169.7,67.5 171.1,68.8 172.5,70.1 174,71.6 175.4,72.2 176.8,74.5 178.2,77.6 179.6,78.6 181.1,77.3 182.5,76.9 183.9,76.9 185.3,75.7 186.8,75.1 188.2,75.1 189.6,75.1 191,74.6 192.4,74.8 193.9,74.1 195.3,74.1 196.7,74.8 198.1,75.1 199.6,75.1 201,75.7 202.4,75.7 203.8,76 205.2,76 206.7,76 208.1,76 209.5,76.6 210.9,76 212.4,76.6 213.8,76 215.2,76 216.6,76 218,75.1 219.5,74.8 220.9,74.1 222.3,73.8 223.7,72.6 225.2,71.9 226.6,70.7 228,70.4 229.4,70.4 230.8,69.7 232.3,70.4 233.7,70.1 235.1,69.4 236.5,69.4 238,69.4 239.4,69.4 240.8,69.4 242.2,69.4 243.6,69.4 245.1,68.5 246.5,68.2 247.9,67.5 249.3,67.5 250.8,66.9 252.2,65.3 253.6,63.4 255,58.4 256.4,56.5 257.9,54 259.3,53.3 260.7,53 262.1,51.8 263.6,50.2 265,51.4 266.4,54.6 267.8,57.1 269.2,59.7 270.7,61.6 272.1,61.3 273.5,56.2 274.9,53 276.4,53 277.8,52.5 279.2,58 280.6,56.8 282,48.6 283.5,51.7 284.9,53.9 286.3,59 287.7,61.8 289.2,65.6 290.6,75.7 292,82"/>
  <polyline class="fig-line" points="36,99.6 37.4,99.6 38.8,99.1 40.3,99.1 41.7,100.3 43.1,100 44.5,100.6 46,99.7 47.4,94.6 48.8,92.8 50.2,93.4 51.6,95.3 53.1,96.9 54.5,97.5 55.9,100 57.3,100.6 58.8,102.5 60.2,102.5 61.6,102.5 63,102.5 64.4,102.8 65.9,103.5 67.3,103.5 68.7,103.5 70.1,104.1 71.6,103.5 73,103.9 74.4,104.4 75.8,106.9 77.2,110.7 78.7,110 80.1,108.8 81.5,81.8 82.9,85.1 84.4,90.2 85.8,92.2 87.2,92.7 88.6,94.3 90,94.3 91.5,94.3 92.9,95.5 94.3,97.2 95.7,98.4 97.2,98.4 98.6,98.4 100,98.4 101.4,98.4 102.8,98.4 104.3,98.4 105.7,98.4 107.1,98.4 108.5,98.4 110,98.4 111.4,98.4 112.8,98.4 114.2,98.4 115.6,98.4 117.1,98.4 118.5,98.4 119.9,98.4 121.3,98.4 122.8,98.4 124.2,98.4 125.6,98.4 127,98.4 128.4,98.4 129.9,98.4 131.3,98.4 132.7,98.4 134.1,98.4 135.6,98.4 137,98.4 138.4,98.4 139.8,98.4 141.2,98.4 142.7,98.4 144.1,98.4 145.5,98.4 146.9,98.4 148.4,98.4 149.8,98.4 151.2,98.4 152.6,98.4 154,98.4 155.5,98.4 156.9,98.4 158.3,98.4 159.7,98.4 161.2,98.4 162.6,98.4 164,98.4 165.4,98.4 166.8,98.4 168.3,98.4 169.7,98.4 171.1,98.4 172.5,98.4 174,98.4 175.4,98.4 176.8,98.4 178.2,98.4 179.6,98.4 181.1,98.4 182.5,98.4 183.9,98.4 185.3,98.4 186.8,98.4 188.2,98.4 189.6,98.4 191,98.4 192.4,98.4 193.9,98.4 195.3,98.4 196.7,98.4 198.1,98.4 199.6,98.4 201,98.4 202.4,98.4 203.8,98.4 205.2,98.4 206.7,98.4 208.1,98.4 209.5,98.4 210.9,98.4 212.4,98.4 213.8,98.4 215.2,98.4 216.6,98.4 218,98.4 219.5,98.4 220.9,98.4 222.3,98.4 223.7,98.4 225.2,98.4 226.6,98.4 228,98.4 229.4,98.4 230.8,98.4 232.3,109.1 233.7,109.1 235.1,109.1 236.5,109.1 238,109.7 239.4,109.1 240.8,109.1 242.2,109.1 243.6,109.1 245.1,109.1 246.5,109.1 247.9,109.1 249.3,109.1 250.8,108.8 252.2,107 253.6,102.2 255,99.1 256.4,99.6 257.9,99.6 259.3,98.2 260.7,96.9 262.1,95.3 263.6,94.6 265,95.4 266.4,96.2 267.8,96.9 269.2,98.1 270.7,99.4 272.1,99 273.5,97.2 274.9,95.9 276.4,95.9 277.8,96.9 279.2,96.9 280.6,96.2 282,92.4 283.5,80.1 284.9,84.5 286.3,87.7 287.7,89.6 289.2,96.8 290.6,108.1 292,113.8"/>
  <path class="frozen-flat" d="M95.7 98.4 H230.8"/>
  <path class="fig-line" d="M95.7 108.4 V116.4 M95.7 112.4 H230.8 M230.8 108.4 V116.4"/>
  <text class="fig-text" x="163.3" y="128.4" text-anchor="middle">96 readings</text>
  <text class="fig-note" x="40" y="62">RH_2</text>
  <text class="fig-note" x="258" y="117">RH_1</text>
  <path class="fig-line" d="M95.7 131 V135 M230.8 131 V135"/>
  <text class="fig-note" x="95.7" y="147" text-anchor="middle">8 Mar 13:00</text>
  <text class="fig-note" x="230.8" y="147" text-anchor="middle">9 Mar 04:50</text>
</svg>
```

```html figure=runs
<svg viewBox="0 0 300 182" role="img" aria-label="Bars for the eight indoor humidity sensors in the training file: the longest run of one repeated value, in readings. RH_1 96, RH_2 17, RH_3 25, RH_4 24, RH_5 17, RH_7 20, RH_8 122, RH_9 25. A line marks the limit of 90 readings, 15 hours. Only RH_1 and RH_8 pass it; the other six stop at 25 or fewer.">
  <style>.runs-bar { fill: var(--muted); fill-opacity: 0.55; } .runs-over { fill: var(--accent); } .runs-limit { stroke: var(--fg); stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="8" y="12">longest run, in readings</text>
  <text class="fig-note" x="8" y="34">RH_1</text>
  <rect class="runs-over" x="48" y="24" width="153.6" height="12" data-value="96" data-dim="w"/>
  <text class="fig-text" x="207.6" y="34">96</text>
  <text class="fig-note" x="8" y="52">RH_2</text>
  <rect class="runs-bar" x="48" y="42" width="27.2" height="12" data-value="17" data-dim="w"/>
  <text class="fig-note" x="81.2" y="52">17</text>
  <text class="fig-note" x="8" y="70">RH_3</text>
  <rect class="runs-bar" x="48" y="60" width="40" height="12" data-value="25" data-dim="w"/>
  <text class="fig-note" x="94" y="70">25</text>
  <text class="fig-note" x="8" y="88">RH_4</text>
  <rect class="runs-bar" x="48" y="78" width="38.4" height="12" data-value="24" data-dim="w"/>
  <text class="fig-note" x="92.4" y="88">24</text>
  <text class="fig-note" x="8" y="106">RH_5</text>
  <rect class="runs-bar" x="48" y="96" width="27.2" height="12" data-value="17" data-dim="w"/>
  <text class="fig-note" x="81.2" y="106">17</text>
  <text class="fig-note" x="8" y="124">RH_7</text>
  <rect class="runs-bar" x="48" y="114" width="32" height="12" data-value="20" data-dim="w"/>
  <text class="fig-note" x="86" y="124">20</text>
  <text class="fig-note" x="8" y="142">RH_8</text>
  <rect class="runs-over" x="48" y="132" width="195.2" height="12" data-value="122" data-dim="w"/>
  <text class="fig-text" x="249.2" y="142">122</text>
  <text class="fig-note" x="8" y="160">RH_9</text>
  <rect class="runs-bar" x="48" y="150" width="40" height="12" data-value="25" data-dim="w"/>
  <text class="fig-note" x="94" y="160">25</text>
  <path class="fig-line runs-limit" d="M192 42 V172"/>
  <text class="fig-text" x="186" y="110" text-anchor="end">limit 90</text>
  <text class="fig-note" x="186" y="124" text-anchor="end">(15 hours)</text>
</svg>
```
