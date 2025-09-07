const BuggyArguments = ({ variable }) => {
  if (Math.random() > 1) {
    
    

    variable = "true";
  }

  return JSON.stringify({
    condition: variable === "true",
    buggedConditionalCheck: variable === "true" ? "true" : "false",
  });
};

const res = BuggyArguments({ variable: "false" });
