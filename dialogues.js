const travelDialogues = [
  {
    "id": "at-0",
    "title": "Hotel check-in",
    "level": 1,
    "turns": [
      {
        "q": "Haben Sie reserviert?",
        "task": "Say you have a reservation.",
        "answers": [
          "Ja, ich habe reserviert.",
          "Ich habe eine Reservierung."
        ]
      },
      {
        "q": "Auf welchen Namen?",
        "task": "Say under your name.",
        "answers": [
          "Auf meinen Namen.",
          "Die Reservierung ist auf meinen Namen."
        ]
      }
    ]
  },
  {
    "id": "at-1",
    "title": "Coffee shop",
    "level": 1,
    "turns": [
      {
        "q": "Was möchten Sie trinken?",
        "task": "Order a coffee.",
        "answers": [
          "Ich möchte einen Kaffee.",
          "Einen Kaffee, bitte."
        ]
      },
      {
        "q": "Mit Milch?",
        "task": "Ask for milk.",
        "answers": [
          "Mit Milch, bitte.",
          "Ja, gerne."
        ]
      }
    ]
  },
  {
    "id": "at-2",
    "title": "Bakery",
    "level": 1,
    "turns": [
      {
        "q": "Was darf es sein?",
        "task": "Ask for two rolls.",
        "answers": [
          "Zwei Semmeln, bitte.",
          "Ich hätte gerne zwei Semmeln."
        ]
      },
      {
        "q": "Sonst noch etwas?",
        "task": "Say no, thank you.",
        "answers": [
          "Nein, danke.",
          "Das ist alles, danke."
        ]
      }
    ]
  },
  {
    "id": "at-3",
    "title": "Greetings",
    "level": 1,
    "turns": [
      {
        "q": "Grüß Gott! Wie geht es Ihnen?",
        "task": "Say you are well.",
        "answers": [
          "Danke, gut.",
          "Mir geht es gut, danke."
        ]
      },
      {
        "q": "Woher kommen Sie?",
        "task": "Say you come from Israel.",
        "answers": [
          "Ich komme aus Israel.",
          "Aus Israel."
        ]
      }
    ]
  },
  {
    "id": "at-4",
    "title": "Directions",
    "level": 1,
    "turns": [
      {
        "q": "Kann ich Ihnen helfen?",
        "task": "Ask where the station is.",
        "answers": [
          "Wo ist der Bahnhof?",
          "Wo finde ich den Bahnhof?"
        ]
      },
      {
        "q": "Gehen Sie geradeaus.",
        "task": "Ask if it is far.",
        "answers": [
          "Ist es weit?",
          "Ist der Bahnhof weit weg?"
        ]
      }
    ]
  },
  {
    "id": "at-5",
    "title": "Shopping",
    "level": 1,
    "turns": [
      {
        "q": "Kann ich Ihnen helfen?",
        "task": "Ask how much this costs.",
        "answers": [
          "Wie viel kostet das?",
          "Was kostet das?"
        ]
      },
      {
        "q": "Möchten Sie es kaufen?",
        "task": "Say yes, please.",
        "answers": [
          "Ja, bitte.",
          "Ja, gerne."
        ]
      }
    ]
  },
  {
    "id": "at-6",
    "title": "Restaurant",
    "level": 1,
    "turns": [
      {
        "q": "Was möchten Sie essen?",
        "task": "Order a schnitzel.",
        "answers": [
          "Ich möchte ein Schnitzel.",
          "Ein Schnitzel, bitte."
        ]
      },
      {
        "q": "Noch etwas?",
        "task": "Ask for the bill.",
        "answers": [
          "Die Rechnung, bitte.",
          "Kann ich bitte zahlen?"
        ]
      }
    ]
  },
  {
    "id": "at-7",
    "title": "Train tickets",
    "level": 2,
    "turns": [
      {
        "q": "Wohin möchten Sie fahren?",
        "task": "Say to Salzburg.",
        "answers": [
          "Nach Salzburg, bitte.",
          "Ich möchte nach Salzburg fahren."
        ]
      },
      {
        "q": "Hin und zurück?",
        "task": "Ask for a return ticket.",
        "answers": [
          "Hin und zurück, bitte.",
          "Eine Rückfahrkarte, bitte."
        ]
      }
    ]
  },
  {
    "id": "at-8",
    "title": "Cable car",
    "level": 2,
    "turns": [
      {
        "q": "Wie viele Karten brauchen Sie?",
        "task": "Ask for four tickets.",
        "answers": [
          "Vier Karten, bitte.",
          "Ich brauche vier Karten."
        ]
      },
      {
        "q": "Für Erwachsene oder Kinder?",
        "task": "Say two adults and two children.",
        "answers": [
          "Zwei Erwachsene und zwei Kinder.",
          "Für zwei Erwachsene und zwei Kinder."
        ]
      }
    ]
  },
  {
    "id": "at-9",
    "title": "Car rental",
    "level": 2,
    "turns": [
      {
        "q": "Haben Sie einen Führerschein?",
        "task": "Say yes, here it is.",
        "answers": [
          "Ja, hier ist er.",
          "Ja, bitte schön."
        ]
      },
      {
        "q": "Wann bringen Sie das Auto zurück?",
        "task": "Say tomorrow morning.",
        "answers": [
          "Morgen früh.",
          "Ich bringe es morgen früh zurück."
        ]
      }
    ]
  },
  {
    "id": "at-10",
    "title": "Supermarket",
    "level": 2,
    "turns": [
      {
        "q": "Suchen Sie etwas?",
        "task": "Ask where the potatoes are.",
        "answers": [
          "Wo sind die Erdäpfel?",
          "Wo sind die Kartoffeln?"
        ]
      },
      {
        "q": "Brauchen Sie eine Tasche?",
        "task": "Say no, you have one.",
        "answers": [
          "Nein, ich habe eine.",
          "Nein danke, ich habe eine Tasche."
        ]
      }
    ]
  },
  {
    "id": "at-11",
    "title": "Family attraction",
    "level": 2,
    "turns": [
      {
        "q": "Wie alt sind die Kinder?",
        "task": "Say they are seven years old.",
        "answers": [
          "Sie sind sieben Jahre alt.",
          "Die Kinder sind sieben Jahre alt."
        ]
      },
      {
        "q": "Möchten Sie eine Familienkarte?",
        "task": "Ask what it costs.",
        "answers": [
          "Was kostet die Familienkarte?",
          "Wie viel kostet die Familienkarte?"
        ]
      }
    ]
  },
  {
    "id": "at-12",
    "title": "Dietary requests",
    "level": 2,
    "turns": [
      {
        "q": "Was möchten Sie bestellen?",
        "task": "Ask whether the soup contains milk.",
        "answers": [
          "Ist Milch in der Suppe?",
          "Enthält die Suppe Milch?"
        ]
      },
      {
        "q": "Ja, leider.",
        "task": "Ask for something without milk.",
        "answers": [
          "Haben Sie etwas ohne Milch?",
          "Ich möchte etwas ohne Milch."
        ]
      }
    ]
  },
  {
    "id": "at-13",
    "title": "Booking a table",
    "level": 2,
    "turns": [
      {
        "q": "Für wie viele Personen?",
        "task": "Book for four people.",
        "answers": [
          "Für vier Personen, bitte.",
          "Ich möchte für vier Personen reservieren."
        ]
      },
      {
        "q": "Um wie viel Uhr?",
        "task": "Say at seven in the evening.",
        "answers": [
          "Um sieben Uhr abends.",
          "Um neunzehn Uhr."
        ]
      }
    ]
  },
  {
    "id": "at-14",
    "title": "Hotel problem",
    "level": 3,
    "turns": [
      {
        "q": "Was ist das Problem?",
        "task": "Explain the heating does not work.",
        "answers": [
          "Die Heizung funktioniert nicht.",
          "Unsere Heizung funktioniert nicht."
        ]
      },
      {
        "q": "Sollen wir jemanden schicken?",
        "task": "Ask for help as soon as possible.",
        "answers": [
          "Bitte so schnell wie möglich.",
          "Können Sie bitte so schnell wie möglich helfen?"
        ]
      }
    ]
  },
  {
    "id": "at-15",
    "title": "Changing plans",
    "level": 3,
    "turns": [
      {
        "q": "Wann möchten Sie anreisen?",
        "task": "Ask to arrive one day later.",
        "answers": [
          "Können wir einen Tag später anreisen?",
          "Wir möchten einen Tag später anreisen."
        ]
      },
      {
        "q": "Soll ich die Reservierung ändern?",
        "task": "Ask whether it costs extra.",
        "answers": [
          "Kostet das extra?",
          "Gibt es zusätzliche Kosten?"
        ]
      }
    ]
  },
  {
    "id": "at-16",
    "title": "Pharmacy",
    "level": 3,
    "turns": [
      {
        "q": "Was fehlt Ihnen?",
        "task": "Say you have a headache.",
        "answers": [
          "Ich habe Kopfschmerzen.",
          "Mein Kopf tut weh."
        ]
      },
      {
        "q": "Seit wann?",
        "task": "Say since yesterday.",
        "answers": [
          "Seit gestern.",
          "Ich habe seit gestern Kopfschmerzen."
        ]
      }
    ]
  },
  {
    "id": "at-17",
    "title": "Lost property",
    "level": 3,
    "turns": [
      {
        "q": "Was haben Sie verloren?",
        "task": "Say you lost your bag.",
        "answers": [
          "Ich habe meine Tasche verloren.",
          "Meine Tasche ist weg."
        ]
      },
      {
        "q": "Wo haben Sie sie zuletzt gesehen?",
        "task": "Say on the train.",
        "answers": [
          "Im Zug.",
          "Ich habe sie zuletzt im Zug gesehen."
        ]
      }
    ]
  },
  {
    "id": "at-18",
    "title": "Weather and hiking",
    "level": 3,
    "turns": [
      {
        "q": "Möchten Sie heute wandern?",
        "task": "Say only if the weather is good.",
        "answers": [
          "Nur wenn das Wetter gut ist.",
          "Ja, wenn das Wetter gut ist."
        ]
      },
      {
        "q": "Es könnte regnen.",
        "task": "Ask for an alternative.",
        "answers": [
          "Gibt es eine Alternative?",
          "Was können wir stattdessen machen?"
        ]
      }
    ]
  },
  {
    "id": "at-19",
    "title": "Small talk",
    "level": 3,
    "turns": [
      {
        "q": "Gefällt es Ihnen hier in Österreich?",
        "task": "Say you like the mountains very much.",
        "answers": [
          "Die Berge gefallen mir sehr gut.",
          "Ich mag die Berge sehr."
        ]
      },
      {
        "q": "Waren Sie schon einmal hier?",
        "task": "Say this is your first visit.",
        "answers": [
          "Nein, ich bin zum ersten Mal hier.",
          "Das ist mein erster Besuch."
        ]
      }
    ]
  }
];
