skills_dev={"python","sql","git"}
skills_tester={"sql","automation","manual"}
# Union:Common skills
Common=skills_dev.Union(skills_tester)
print(common)

