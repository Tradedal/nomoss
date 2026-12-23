# [Technical subject]

Choose the sections that fit the document. Replace each bracketed heading with the technical subject and remove the instructions. Keep the section title specific enough for someone who follows a direct link.

## [Service or feature coverage]

State what readers can use and the scope of that claim. Use the terms readers will search for, such as AWS service names. For each service, describe what the application can accomplish and which requirements need separate work. Where support depends on configuration, give the condition beside the affected operation.

Link to the API or example that establishes the behavior. Keep generation procedures in the contributor guide. If you give a coverage figure, identify the source and version of the complete set against which you measured it.

## [Operation or design decision]

Explain what starts the operation, which result its caller needs and what determines the outcome. For a design decision, identify the constraint and explain its consequence for the application. When another operation depends on that result, show how it uses the value.

## [Application example]

Describe the starting state and the change the reader will make. Specify the working directory, prerequisites and required settings before the first command that depends on them.

```sh
[Command that runs the example]
```

Show the observable result. Explain which part confirms the change and how it determines the next action. For an example that creates resources, provide the removal command and describe what remains afterward.

## [Failure and recovery]

Identify the operation that failed and the message or state that distinguishes this failure. Explain what completed before the failure and what prevented the remaining work.

Give the corrective action and explain which operation the reader can safely repeat. Show the result that confirms recovery.

## [Measured property and comparison]

Name the alternatives and the workload they performed. Explain the decision the measurement informs. Define what each figure measures, its units and the conditions that affect the comparison. Place software versions and test settings here.

| [Workload] | [First alternative and unit] | [Second alternative and unit] |
| --- | ---: | ---: |
| [Operation] | [Observed value] | [Observed value] |

Interpret the measured difference for the stated workload. Explain how it affects the reader’s decision and which conditions limit that conclusion.

## References

Link the contract, source or measurement record beside the claim it establishes. Keep this section for additional material the reader needs to continue with a related task.
