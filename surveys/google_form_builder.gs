/**
 * Creates the public land survey for the Buy Back Our Lands brief.
 *
 * How to use:
 * 1. Open https://script.google.com and create a new project.
 * 2. Paste this file into Code.gs.
 * 3. Run createPublicLandSurvey() once and authorise the script.
 * 4. Open the execution log to find the form URL, or open Google Drive.
 *
 * The script creates the form only. It does not collect email addresses.
 * Keep the response spreadsheet private. Do not add a contact field to this
 * form; use a separate contact form so that answers stay anonymous.
 */

function createPublicLandSurvey() {
  const form = FormApp.create("Buy Back Our Lands: Public Survey");

  form.setDescription(
    "An independent survey on land in the Maldives. This is not a government survey. " +
    "Your answers are anonymous and reported only in aggregate. You may skip any question. " +
    "Do not enter your name, ID number, address, employer or land title number."
  );
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setConfirmationMessage(
    "Thank you. Your response will help show what people want to change, what they want to keep, " +
    "and where the reform needs to be fairer."
  );

  form.addCheckboxItem()
    .setTitle("Consent")
    .setHelpText("This survey is voluntary. You may skip any question and stop at any time.")
    .setChoiceValues(["I agree to take part"])
    .setRequired(true);

  form.addPageBreakItem().setTitle("About you");

  form.addMultipleChoiceItem()
    .setTitle("1. Where do you live?")
    .setChoiceValues([
      "Malé",
      "Hulhumalé",
      "Villimalé",
      "Another inhabited island",
      "A resort, industrial or non-administrative island",
      "Living abroad",
      "Prefer not to say"
    ]);

  form.addMultipleChoiceItem()
    .setTitle("2. How old are you?")
    .setChoiceValues([
      "18–24", "25–34", "35–44", "45–54", "55–64", "65 or older", "Prefer not to say"
    ]);

  form.addMultipleChoiceItem()
    .setTitle("3. How do you describe yourself?")
    .setChoiceValues(["Woman", "Man", "Non-binary or another identity", "Prefer not to say"]);

  form.addMultipleChoiceItem()
    .setTitle("4. How many people live in your household?")
    .setChoiceValues(["1", "2–3", "4–6", "7 or more", "Prefer not to say"]);

  form.addMultipleChoiceItem()
    .setTitle("5. What is your monthly household income?")
    .setHelpText("This question is optional. It helps us understand who is affected by land prices and taxes.")
    .setChoiceValues([
      "Under MVR 10,000",
      "MVR 10,000–20,000",
      "MVR 20,001–35,000",
      "MVR 35,001–50,000",
      "More than MVR 50,000",
      "Prefer not to say"
    ]);

  form.addPageBreakItem().setTitle("Your connection to land");

  form.addMultipleChoiceItem()
    .setTitle("6. How do you live in your current home?")
    .setChoiceValues([
      "I own the home and the land",
      "I own a flat or apartment",
      "I hold a lease",
      "I live on family land",
      "I rent",
      "I live in employer housing",
      "Other",
      "Prefer not to say"
    ]);

  form.addMultipleChoiceItem()
    .setTitle("7. How many homes does your household own?")
    .setHelpText("Count homes in the Maldives and abroad. Do not count a home you rent but do not own.")
    .setChoiceValues(["None", "One", "Two", "Three", "Four or more", "Prefer not to say"]);

  form.addMultipleChoiceItem()
    .setTitle("8. Have you inherited land or a home, or do you expect to?")
    .setChoiceValues([
      "Yes, I have inherited", "Yes, I expect to inherit", "No", "Not sure", "Prefer not to say"
    ]);

  form.addCheckboxItem()
    .setTitle("9. If you own land, how is it used?")
    .setHelpText("Select all that apply. Skip if you do not own land.")
    .setChoiceValues([
      "My main home",
      "A second home",
      "Farmland",
      "A shop, office or business",
      "Rented out",
      "Vacant",
      "Inherited family land",
      "Other",
      "I do not own land"
    ]);

  form.addPageBreakItem().setTitle("What you see");

  form.addCheckboxItem()
    .setTitle("10. What are the biggest land problems in the Maldives?")
    .setHelpText("Select up to three.")
    .setChoiceValues([
      "Foreign leases or foreign control of land",
      "Land hoarding by a few families or companies",
      "High land and house prices",
      "Unclear titles and missing records",
      "Inheritance disputes",
      "Farmland being lost or converted",
      "Beaches or shorelines being blocked",
      "Secret deals and corruption",
      "Weak enforcement of the rules",
      "None of these",
      "Other"
    ]);

  form.addMultipleChoiceItem()
    .setTitle("11. How easy is it for a young Maldivian family to get land or a home?")
    .setChoiceValues(["Very hard", "Hard", "Neither easy nor hard", "Easy", "Very easy", "Don't know"]);

  form.addGridItem()
    .setTitle("12. How much do you trust each of these to make fair decisions about land?")
    .setRows([
      "The government",
      "Your island council",
      "The courts",
      "Developers and investors",
      "The land registry",
      "The People's Majlis"
    ])
    .setColumns(["1 Not at all", "2", "3", "4", "5 A lot", "Don't know"]);

  form.addPageBreakItem().setTitle("What should change");

  form.addGridItem()
    .setTitle("13. How much do you support each of these measures?")
    .setRows([
      "A 33-year maximum on foreign land leases",
      "A ban on rolling or resetting leases",
      "Refunding the extension fee when years beyond 33 are cancelled",
      "A public land register with owner names and lease terms",
      "A public audit of the 54 ninety-nine-year resort leases",
      "Public tenders and published contracts for land deals",
      "One home per household free of the new land tax",
      "A progressive tax on additional homes",
      "Returning vacant state land if it is not built on in five years",
      "Protecting active farmland from the holding tax",
      "One inheritance rule for resorts, farms and homes",
      "A local referendum before community land is leased",
      "A guarantee of public access to beaches and shorelines",
      "An independent National Land Commission",
      "A referendum before any future increase in the 33-year cap"
    ])
    .setColumns([
      "1 Strongly oppose", "2 Oppose", "3 Neutral", "4 Support", "5 Strongly support", "Don't know"
    ]);

  form.addParagraphTextItem()
    .setTitle("14. Which three measures are most urgent?")
    .setHelpText("Write the first three you would prioritise, using the list in question 13.");

  form.addPageBreakItem().setTitle("The 33-year cap");

  form.addScaleItem()
    .setTitle("15. Some people say a 99-year lease is effectively a sale. Others say it is a normal lease.")
    .setBounds(1, 5)
    .setLabels("It is a normal lease", "It is effectively a sale");

  form.addMultipleChoiceItem()
    .setTitle("16. If the state cancels the years beyond 33, what should the investor get back?")
    .setChoiceValues([
      "The extension fee only",
      "The extension fee plus interest",
      "The extension fee plus a share of the lost value",
      "The full market value of the cancelled years",
      "Nothing",
      "Don't know"
    ]);

  form.addMultipleChoiceItem()
    .setTitle("17. If a unit in a new zone has already been sold, who should get the compensation if the lease is shortened?")
    .setChoiceValues(["The developer", "The unit owner", "Split between them", "The state", "Don't know"]);

  form.addMultipleChoiceItem()
    .setTitle("18. When a resort lease reaches 33 years, what should happen?")
    .setChoiceValues([
      "Open tender; the sitting operator may bid",
      "The sitting operator gets priority but must compete",
      "Automatic renewal for the sitting operator",
      "The state takes over and runs it",
      "Don't know"
    ]);

  form.addPageBreakItem().setTitle("Inheritance");

  form.addGridItem()
    .setTitle("19. Who should be allowed to inherit the remaining lease? Not a new term; just the years left.")
    .setRows([
      "A farmer's child who continues farming",
      "A farmer's child who does not farm",
      "A resort owner's child",
      "A citizen child of a family home",
      "A foreign spouse or foreign child"
    ])
    .setColumns(["Yes", "No", "Not sure"]);

  form.addPageBreakItem().setTitle("The land holding tax");

  form.addMultipleChoiceItem()
    .setTitle("20. Should every household get one home free of the new land holding tax?")
    .setChoiceValues([
      "Yes",
      "Yes, but only if the household lives there most of the year",
      "No",
      "Don't know"
    ]);

  form.addMultipleChoiceItem()
    .setTitle("21. If a household owns a second home, what annual tax on its value is fair?")
    .setHelpText("The family's main home would be exempt in every case.")
    .setChoiceValues(["0 per cent", "1 per cent", "2 per cent", "3 per cent or more", "Don't know"]);

  form.addMultipleChoiceItem()
    .setTitle("22. If state-allocated land is not built on within five years, what should happen?")
    .setChoiceValues([
      "It should return to the state for another family",
      "It should be taxed more, but the owner keeps it",
      "The owner should get more time",
      "Depends on the reason",
      "Don't know"
    ]);

  form.addMultipleChoiceItem()
    .setTitle("23. Should private empty land pay a higher tax?")
    .setChoiceValues(["Yes", "No", "Depends", "Don't know"]);

  form.addPageBreakItem().setTitle("Transparency and community");

  form.addMultipleChoiceItem()
    .setTitle("24. Should the public land register show the names of owners?")
    .setChoiceValues([
      "Yes, full names and lease terms",
      "Yes, but hide individual names and show only companies and lease terms",
      "No",
      "Don't know"
    ]);

  form.addMultipleChoiceItem()
    .setTitle("25. Should a local referendum be required before community land is leased?")
    .setChoiceValues(["Yes", "No", "Depends", "Don't know"]);

  form.addMultipleChoiceItem()
    .setTitle("26. Has public access to a beach or shoreline been blocked near you?")
    .setChoiceValues(["Yes", "No", "Not sure"]);

  form.addParagraphTextItem()
    .setTitle("If yes, what happened?")
    .setHelpText("Optional. Do not name a person or give a home address.");

  form.addPageBreakItem().setTitle("Open question");

  form.addParagraphTextItem()
    .setTitle("27. What one thing should the government do in the next six months?")
    .setHelpText("Maximum 500 characters.");

  form.addParagraphTextItem()
    .setTitle("28. Is there anything else you want to say about land in the Maldives?")
    .setHelpText("Optional.");

  form.addMultipleChoiceItem()
    .setTitle("29. How did you hear about this survey?")
    .setChoiceValues([
      "Social media",
      "Island council or island office",
      "Community group or mosque",
      "TV, radio or newspaper",
      "Friend or family",
      "Public meeting or event",
      "Other"
    ]);

  form.addPageBreakItem().setTitle("Follow-up");

  form.addSectionHeaderItem()
    .setTitle("Would you take part in a follow-up interview?")
    .setHelpText(
      "If yes, use the separate contact form at [insert link]. Do not enter your name, phone or email here. " +
      "This keeps your answers anonymous."
    );

  Logger.log("Form created: " + form.getPublishedUrl());
  Logger.log("Edit URL: " + form.getEditUrl());
  Logger.log("Response spreadsheet: " + form.getDestinationId());
  return form;
}
