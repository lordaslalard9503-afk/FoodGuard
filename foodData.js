const foodData = {
  "milk": {
    "name": "Milk",
    "adulterants": [
      {
        "name": "Water",
        "purpose": "Dilution of milk to increase quantity for economic gain.",
        "test": [
          "Pour a few drops of milk on a clean polished plate.",
          "Observe how quickly it spreads: pure milk spreads slowly; diluted milk spreads quickly.",
          "Smell the milk carefully: unusual watery or thin smell may indicate adulteration.",
          "Taste a small amount: thin or watery taste confirms dilution.",
          "Boil a small sample: milk boiling faster than usual may indicate added water.",
          "Check consistency: thinner than normal consistency confirms water addition."
        ],
        "observation": "Fast spreading, watery smell, thin taste, or unusual boiling indicates water adulteration."
      },
      {
        "name": "Starch",
        "purpose": "Increase thickness of milk to mimic richness.",
        "test": [
          "Take a small amount of milk in a cup.",
          "Add 2–3 drops of iodine solution.",
          "Observe any blue coloration: blue indicates starch presence.",
          "Smell the milk: chemical odor may indicate starch adulteration.",
          "Boil milk: unusual thickness may confirm adulteration.",
          "Taste a small amount: pasty or sticky taste also indicates starch."
        ],
        "observation": "Blue color with iodine and unusual thickness confirms starch adulteration."
      }
    ]
  },

  "sugar": {
    "name": "Sugar",
    "adulterants": [
      {
        "name": "Washing Soda",
        "purpose": "Increase weight for economic gain.",
        "test": [
          "Dissolve sugar in water in a glass.",
          "Observe for effervescence or bubbling.",
          "Taste a small drop: salty or soapy taste indicates washing soda.",
          "Boil the solution: unusual foaming may indicate adulteration."
        ],
        "observation": "Effervescence or unusual taste indicates washing soda adulteration."
      },
      {
        "name": "Chalk Powder",
        "purpose": "Increase weight and bulk for profit.",
        "test": [
          "Dissolve sugar in water.",
          "Observe white residue or sediment at the bottom.",
          "Taste a pinch: gritty texture confirms adulteration."
        ],
        "observation": "White residue or gritty feel indicates chalk adulteration."
      }
    ]
  },

  "salt": {
    "name": "Salt",
    "adulterants": [
      {
        "name": "Chalk Powder",
        "purpose": "Increase weight for profit.",
        "test": [
          "Dissolve salt in water.",
          "Filter the solution and observe residue.",
          "Taste a small pinch: gritty texture confirms adulteration."
        ],
        "observation": "Residue or gritty texture indicates chalk adulteration."
      },
      {
        "name": "White Stone Powder",
        "purpose": "Mimic pure salt to deceive buyers.",
        "test": [
          "Dissolve salt in water.",
          "Observe insoluble particles floating or settling.",
          "Taste and compare: unusual texture confirms adulteration."
        ],
        "observation": "Particles or unusual texture indicate white stone powder adulteration."
      }
    ]
  },

  "turmeric": {
    "name": "Turmeric",
    "adulterants": [
      {
        "name": "Metanil Yellow",
        "purpose": "Enhance color to make it more vibrant.",
        "test": [
          "Mix turmeric with alcohol.",
          "Add few drops of HCl and observe color change.",
          "Pink or red indicates Metanil Yellow.",
          "Taste small amount: slight chemical taste indicates adulteration.",
          "Boil turmeric in water: unnatural color persistence confirms adulteration."
        ],
        "observation": "Pink/red color indicates Metanil Yellow adulteration."
      },
      {
        "name": "Chalk Powder",
        "purpose": "Increase weight for profit.",
        "test": [
          "Mix turmeric in water.",
          "Observe residue at the bottom.",
          "Taste small quantity: gritty texture confirms chalk.",
          "Add dilute HCl: fizzing confirms chalk presence.",
          "Check color: white residue indicates adulteration."
        ],
        "observation": "White residue and fizzing confirms chalk adulteration."
      }
    ]
  },
"coffee": {
  "name": "Coffee",
  "adulterants": [
    {
      "name": "Chicory",
      "purpose": "Extend coffee to reduce cost.",
      "test": [
        "Brew a small amount of coffee powder in hot water.",
        "Taste the brewed coffee: chicory adds a bitter flavor.",
        "Observe color: adulterated coffee is darker brown than pure coffee.",
        "Smell carefully: unusual earthy odor indicates chicory.",
        "Boil in water and observe residue: excessive sediment may indicate chicory."
      ],
      "observation": "Bitter taste, darker color, and unusual sediment indicate chicory adulteration."
    },
    {
      "name": "Starch",
      "purpose": "Increase weight of coffee powder for profit.",
      "test": [
        "Add a few drops of iodine solution to coffee powder.",
        "Observe blue coloration: indicates starch presence.",
        "Smell the powder: unusual chemical odor confirms adulteration.",
        "Boil a small quantity in water and observe residue: sticky or thick layer indicates starch.",
        "Taste a pinch: pasty or thick texture confirms adulteration."
      ],
      "observation": "Blue color with iodine indicates starch adulteration in coffee."
    }
  ]
},
"tea": {
  "name": "Tea",
  "adulterants": [
    {
      "name": "Color Powder",
      "purpose": "Enhance appearance to attract customers.",
      "test": [
        "Boil tea leaves in water for 5–10 minutes.",
        "Observe the water color: unnatural bright color indicates adulteration.",
        "Smell the tea: chemical odor indicates artificial coloring.",
        "Taste a small brewed sample: unusual sharpness confirms adulteration.",
        "Check residue at the bottom: bright particles indicate color powder."
      ],
      "observation": "Bright color in water and chemical odor indicates color powder adulteration."
    },
    {
      "name": "Dust",
      "purpose": "Increase weight for profit.",
      "test": [
        "Boil tea leaves in water.",
        "Observe residue at the bottom after brewing.",
        "Taste brewed tea: excessive sediment or unusual bitterness indicates dust.",
        "Smell for chemical or earthy odor.",
        "Compare brew with pure tea for texture and color differences."
      ],
      "observation": "Excess sediment, unusual color, or taste indicates dust adulteration."
    }
  ]
},
"flour": {
  "name": "Flour",
  "adulterants": [
    {
      "name": "Chalk Powder",
      "purpose": "Increase weight for profit.",
      "test": [
        "Mix flour in water.",
        "Observe residue at the bottom.",
        "Taste small quantity: gritty texture confirms chalk.",
        "Boil in water: residue persistence indicates adulteration.",
        "Check color: white residue confirms chalk."
      ],
      "observation": "White residue and gritty texture indicates chalk adulteration."
    },
    {
      "name": "Starch",
      "purpose": "Increase thickness and bulk.",
      "test": [
        "Add iodine solution to flour sample.",
        "Observe blue coloration: indicates starch presence.",
        "Taste a small amount: pasty texture confirms adulteration.",
        "Boil in water: sticky or thick layer indicates starch.",
        "Smell for unusual chemical odor."
      ],
      "observation": "Blue color with iodine and sticky texture indicates starch adulteration."
    }
  ]
},
"ghee": {
  "name": "Ghee",
  "adulterants": [
    {
      "name": "Vanaspati",
      "purpose": "Reduce cost by mixing cheaper fat.",
      "test": [
        "Heat small amount of ghee in a pan.",
        "Observe color and texture: unnatural yellow or pasty texture indicates adulteration.",
        "Smell carefully: chemical or synthetic odor may indicate vanaspati.",
        "Taste a small quantity: unusual or artificial flavor confirms adulteration.",
        "Cool and observe: separation or uneven consistency may indicate adulteration."
      ],
      "observation": "Unnatural color, chemical smell, and pasty texture indicate vanaspati adulteration."
    },
    {
      "name": "Starch",
      "purpose": "Fake ghee to increase weight.",
      "test": [
        "Mix ghee with iodine solution.",
        "Observe blue coloration: indicates starch presence.",
        "Taste small amount: pasty or thick texture confirms adulteration.",
        "Heat small quantity: unusual residue may indicate adulteration.",
        "Smell: chemical odor confirms starch adulteration."
      ],
      "observation": "Blue color with iodine and unusual texture indicates starch adulteration."
    }
  ]
},
"oil": {
  "name": "Oil",
  "adulterants": [
    {
      "name": "Argemone Oil",
      "purpose": "Reduce cost by mixing toxic Argemone oil.",
      "test": [
        "Add a few drops of water to the oil.",
        "Observe separation: presence of yellow layer indicates Argemone oil.",
        "Smell carefully: pungent or chemical odor confirms adulteration.",
        "Taste a very small quantity carefully: bitter or unusual taste indicates adulteration.",
        "Boil a small sample: unusual residue or film indicates adulteration."
      ],
      "observation": "Yellow layer separation, unusual smell, or bitter taste indicates Argemone oil adulteration."
    },
    {
      "name": "Mineral Oil",
      "purpose": "Increase volume for profit.",
      "test": [
        "Heat small quantity of oil.",
        "Observe any chemical smell: unusual odor indicates mineral oil.",
        "Check consistency: thinner than normal confirms adulteration.",
        "Cool and observe for residue: sticky film may indicate adulteration.",
        "Taste very small amount carefully: oily chemical taste confirms adulteration."
      ],
      "observation": "Chemical smell, thin consistency, or sticky residue indicates mineral oil adulteration."
    }
  ]
},
"rice": {
  "name": "Rice",
  "adulterants": [
    {
      "name": "Stone Chips",
      "purpose": "Increase weight for profit.",
      "test": [
        "Soak rice in water.",
        "Observe sinking stones: stones sink while rice floats.",
        "Feel grains: hard or uneven grains indicate adulteration.",
        "Sort and inspect under light: unusual shapes or textures indicate adulteration.",
        "Taste small quantity: gritty texture confirms adulteration."
      ],
      "observation": "Sinking stones and gritty texture indicate adulteration."
    },
    {
      "name": "Colored Grains",
      "purpose": "Enhance look for marketing purposes.",
      "test": [
        "Observe grains under bright light.",
        "Compare color of all grains: uneven or unnatural colors indicate adulteration.",
        "Boil a small quantity: color dissolving in water confirms artificial coloring.",
        "Taste a few grains: unusual flavor confirms adulteration.",
        "Smell carefully: chemical odor may be present."
      ],
      "observation": "Uneven or unnatural colors indicate adulteration."
    }
  ]
},
"wheat": {
  "name": "Wheat",
  "adulterants": [
    {
      "name": "Chalk Powder",
      "purpose": "Increase weight for profit.",
      "test": [
        "Soak wheat in water.",
        "Observe residue at the bottom: white chalk residue confirms adulteration.",
        "Taste small amount: gritty texture indicates chalk.",
        "Boil and observe: persistent residue confirms adulteration.",
        "Smell for chemical odor."
      ],
      "observation": "White residue and gritty texture indicates chalk adulteration."
    },
    {
      "name": "Artificial Coloring",
      "purpose": "Enhance appearance for marketing.",
      "test": [
        "Boil wheat in water.",
        "Observe water color: abnormal or bright color indicates adulteration.",
        "Taste small quantity: unusual flavor may confirm coloring.",
        "Smell carefully: chemical odor may be present.",
        "Inspect grains under light: shiny or bright grains indicate adulteration."
      ],
      "observation": "Bright water color and shiny grains indicate artificial coloring adulteration."
    }
  ]
},
"lentils": {
  "name": "Lentils",
  "adulterants": [
    {
      "name": "Stone Pieces",
      "purpose": "Increase weight for profit.",
      "test": [
        "Soak lentils in water.",
        "Observe sinking stones: stones sink while lentils float.",
        "Sort manually and feel for hard pieces.",
        "Taste small quantity: hard grit indicates adulteration.",
        "Inspect under bright light for unusual shapes."
      ],
      "observation": "Sinking stones and hard pieces indicate adulteration."
    },
    {
      "name": "Polished Powder",
      "purpose": "Make lentils shiny to attract buyers.",
      "test": [
        "Rub lentils between fingers.",
        "Observe powder or shine: excessive shine indicates adulteration.",
        "Boil small quantity: residue may indicate polish.",
        "Taste small sample: unusual texture confirms adulteration.",
        "Smell carefully: chemical odor may be present."
      ],
      "observation": "Excessive shine and residue indicate polished powder adulteration."
    }
  ]
},
"spices": {
  "name": "Spices",
  "adulterants": [
    {
      "name": "Artificial Colors",
      "purpose": "Enhance color for appearance.",
      "test": [
        "Dissolve a pinch of spice in water.",
        "Observe color dissolution: unnatural bright color indicates adulteration.",
        "Taste a small amount: chemical flavor confirms coloring.",
        "Smell carefully: chemical odor may be present.",
        "Inspect under light: overly shiny particles indicate adulteration."
      ],
      "observation": "Bright unnatural color and chemical smell indicate artificial coloring."
    },
    {
      "name": "Powdered Chalk",
      "purpose": "Increase weight for profit.",
      "test": [
        "Mix spice in water and stir.",
        "Observe residue: white powder at the bottom indicates chalk.",
        "Taste a small quantity: gritty texture confirms adulteration.",
        "Smell for chemical odor.",
        "Boil small amount: persistent residue confirms chalk presence."
      ],
      "observation": "White residue and gritty texture indicate chalk adulteration."
    }
  ]
},
"fruits": {
  "name": "Fruits",
  "adulterants": [
    {
      "name": "Wax Coating",
      "purpose": "Preserve freshness and shine.",
      "test": [
        "Rub fruit with a clean cloth.",
        "Observe residue: wax traces indicate coating.",
        "Smell carefully: chemical odor may be present.",
        "Boil small amount of peel in water: wax may float.",
        "Taste a small portion: unusual texture confirms wax."
      ],
      "observation": "Residue and unusual texture indicate wax coating adulteration."
    },
    {
      "name": "Artificial Color",
      "purpose": "Enhance appearance for marketing.",
      "test": [
        "Cut fruit and observe inside color.",
        "Compare color outside vs inside: uneven or unnatural indicates adulteration.",
        "Boil small sample: color dissolves in water confirms coloring.",
        "Taste a small portion: chemical taste confirms adulteration.",
        "Smell for unusual odor."
      ],
      "observation": "Uneven or unnatural color and chemical taste indicate artificial coloring."
    }
  ]
},
"vegetables": {
  "name": "Vegetables",
  "adulterants": [
    {
      "name": "Color Powder",
      "purpose": "Enhance look for better sales.",
      "test": [
        "Wash vegetable thoroughly.",
        "Observe water: color dissolving indicates artificial coloring.",
        "Taste a small portion: chemical flavor confirms adulteration.",
        "Smell carefully: chemical odor may be present.",
        "Inspect under bright light for unusual shine."
      ],
      "observation": "Color dissolving in water and chemical taste indicates color powder adulteration."
    },
    {
      "name": "Preservatives",
      "purpose": "Increase shelf life.",
      "test": [
        "Smell vegetable: chemical odor indicates preservative use.",
        "Boil small portion: unnatural resistance to softening confirms adulteration.",
        "Inspect texture: unusually firm indicates preservatives.",
        "Taste a small portion: chemical flavor confirms adulteration.",
        "Observe water after washing: residue may indicate preservative."
      ],
      "observation": "Chemical odor, firm texture, and residue indicate preservative adulteration."
    }
  ]
},
"juice": {
  "name": "Juice",
  "adulterants": [
    {
      "name": "Artificial Color",
      "purpose": "Enhance appearance for marketing.",
      "test": [
        "Pour juice in clear glass and observe color.",
        "Add water: unnatural bright color dissolving indicates adulteration.",
        "Taste a small amount: chemical flavor confirms coloring.",
        "Smell carefully: chemical odor may be present.",
        "Check sediment: unusual particles indicate adulteration."
      ],
      "observation": "Bright color dissolving and chemical taste indicates artificial coloring."
    },
    {
      "name": "Excess Sugar",
      "purpose": "Sweeten juice for taste enhancement.",
      "test": [
        "Taste small quantity: overly sweet taste indicates added sugar.",
        "Measure density with hydrometer: higher than normal indicates sugar addition.",
        "Observe residues when boiled: syrupy layer confirms added sugar.",
        "Smell carefully: unusually sweet smell may indicate adulteration.",
        "Check for quick fermentation: excess sugar promotes faster fermentation."
      ],
      "observation": "Overly sweet taste and syrupy residue indicate sugar adulteration."
    }
  ]
},
"paneer": {
  "name": "Paneer",
  "adulterants": [
    {
      "name": "Starch",
      "purpose": "Increase weight for profit.",
      "test": [
        "Add iodine solution to paneer.",
        "Observe blue coloration: confirms starch presence.",
        "Taste small piece: sticky or pasty texture confirms adulteration.",
        "Boil small piece: unusual thick residue indicates starch.",
        "Smell carefully: chemical odor may be present."
      ],
      "observation": "Blue color with iodine and sticky texture indicates starch adulteration."
    },
    {
      "name": "Detergent",
      "purpose": "Increase firmness and whiteness.",
      "test": [
        "Smell paneer carefully: chemical odor indicates detergent.",
        "Taste very small piece: unusual taste confirms adulteration.",
        "Boil small piece: excessive froth indicates detergent presence.",
        "Observe texture: unnatural firmness confirms adulteration.",
        "Inspect water after washing: froth formation indicates detergent."
      ],
      "observation": "Chemical smell, froth, and firm texture indicate detergent adulteration."
    }
  ]
},
"curd": {
  "name": "Curd",
  "adulterants": [
    {
      "name": "Synthetic Cream",
      "purpose": "Enhance texture for creaminess.",
      "test": [
        "Taste small portion: unnatural creamy taste confirms adulteration.",
        "Observe surface: excessive smoothness indicates synthetic cream.",
        "Boil small sample: unusual residue indicates adulteration.",
        "Smell carefully: chemical odor may be present.",
        "Compare thickness with pure curd: abnormal consistency indicates adulteration."
      ],
      "observation": "Unnatural creamy taste and abnormal consistency indicate synthetic cream adulteration."
    },
    {
      "name": "Excess Water",
      "purpose": "Increase volume for profit.",
      "test": [
        "Drain curd through muslin cloth.",
        "Observe water collected: excessive water indicates adulteration.",
        "Taste small portion: watery consistency confirms adulteration.",
        "Boil small sample: thin consistency confirms excess water.",
        "Smell carefully: diluted smell confirms adulteration."
      ],
      "observation": "Watery texture and excessive drainage indicate water adulteration."
    }
  ]
},
"bread": {
  "name": "Bread",
  "adulterants": [
    {
      "name": "Color Additives",
      "purpose": "Enhance appearance for market.",
      "test": [
        "Observe crust and inner portion: unnatural color indicates adulteration.",
        "Taste small portion: unusual flavor may confirm coloring.",
        "Smell carefully: chemical odor may be present.",
        "Boil a small piece: unusual residue confirms coloring.",
        "Inspect under bright light: shiny or bright patches indicate adulteration."
      ],
      "observation": "Artificial coloring and unusual taste indicate adulteration."
    },
    {
      "name": "Preservatives",
      "purpose": "Increase shelf life.",
      "test": [
        "Smell bread carefully: chemical odor indicates preservatives.",
        "Observe texture: unusually soft or firm indicates adulteration.",
        "Boil small portion: persistent residue confirms preservatives.",
        "Taste very small portion: chemical flavor confirms adulteration.",
        "Check packaging: label may indicate preservative presence."
      ],
      "observation": "Chemical odor and unusual texture indicate preservative adulteration."
    }
  ]
},
"chocolate": {
  "name": "Chocolate",
  "adulterants": [
    {
      "name": "Vegetable Fat",
      "purpose": "Reduce cost by replacing cocoa fat.",
      "test": [
        "Heat a small piece of chocolate.",
        "Observe melting: unusual texture or separation indicates adulteration.",
        "Taste a small piece: waxy or greasy feel confirms vegetable fat.",
        "Smell carefully: chemical odor may be present.",
        "Check label: presence of non-cocoa fats confirms adulteration."
      ],
      "observation": "Waxy texture and unusual melting indicate vegetable fat adulteration."
    },
    {
      "name": "Artificial Flavor",
      "purpose": "Enhance taste unnaturally.",
      "test": [
        "Taste a small piece: chemical or strong artificial taste confirms adulteration.",
        "Smell chocolate carefully: unnatural scent indicates flavoring.",
        "Heat slightly: flavor may change abruptly.",
        "Observe color and texture: slight unnatural shine may appear.",
        "Compare with pure chocolate: noticeable difference confirms adulteration."
      ],
      "observation": "Unnatural taste and smell indicate artificial flavor adulteration."
    }
  ]
},
"ice cream": {
  "name": "Ice Cream",
  "adulterants": [
    {
      "name": "Synthetic Milk Solids",
      "purpose": "Reduce cost by replacing real milk.",
      "test": [
        "Melt a small portion of ice cream.",
        "Observe texture: grainy or powdery residue indicates adulteration.",
        "Taste a small portion: chemical or pasty flavor confirms synthetic solids.",
        "Smell carefully: unusual chemical odor may be present.",
        "Check label for added synthetic milk solids."
      ],
      "observation": "Grainy texture and unusual taste indicate synthetic milk solids adulteration."
    },
    {
      "name": "Artificial Colors",
      "purpose": "Enhance look and appeal.",
      "test": [
        "Observe ice cream: unnatural bright colors indicate adulteration.",
        "Taste a small portion: chemical taste may confirm coloring.",
        "Boil a small portion in water: colors dissolve confirming additives.",
        "Smell carefully: chemical odor may be present.",
        "Check packaging for color additives."
      ],
      "observation": "Bright unnatural color and chemical taste indicate color adulteration."
    }
  ]
},
"soft drinks": {
  "name": "Soft Drinks",
  "adulterants": [
    {
      "name": "Excess Sugar",
      "purpose": "Increase sweetness artificially.",
      "test": [
        "Taste a small amount: overly sweet taste indicates adulteration.",
        "Observe bubbles: excessively fizzy may indicate added sugar.",
        "Measure density: higher than normal confirms sugar addition.",
        "Boil small sample: syrupy residue confirms sugar.",
        "Smell carefully: overly sweet smell indicates adulteration."
      ],
      "observation": "Overly sweet taste and syrupy residue indicate excess sugar."
    },
    {
      "name": "Artificial Colors",
      "purpose": "Enhance appearance and appeal.",
      "test": [
        "Observe color in glass: unnatural bright color indicates adulteration.",
        "Taste a small amount: chemical taste confirms coloring.",
        "Boil small sample: colors dissolve confirming additive presence.",
        "Smell carefully: chemical odor may be present.",
        "Compare with pure soft drink: noticeable difference confirms adulteration."
      ],
      "observation": "Bright unnatural color and chemical taste indicate color adulteration."
    }
  ]
},
"buttermilk": {
  "name": "Buttermilk",
  "adulterants": [
    {
      "name": "Excess Water",
      "purpose": "Increase volume for profit.",
      "test": [
        "Observe consistency: unusually thin indicates water addition.",
        "Taste small portion: watery taste confirms adulteration.",
        "Boil small sample: thin residue confirms water addition.",
        "Smell carefully: diluted aroma confirms adulteration.",
        "Drain through muslin cloth: excessive liquid confirms water."
      ],
      "observation": "Thin consistency and watery taste indicate excess water."
    },
    {
      "name": "Detergent",
      "purpose": "Preserve texture and froth.",
      "test": [
        "Smell buttermilk carefully: chemical odor indicates detergent.",
        "Shake a small sample: long-lasting froth indicates detergent.",
        "Taste a small portion: unusual chemical flavor confirms adulteration.",
        "Observe texture: unusually smooth or foamy indicates detergent.",
        "Boil small sample: persistent froth confirms adulteration."
      ],
      "observation": "Chemical smell and persistent froth indicate detergent adulteration."
    }
  ]
},
"cocoa": {
  "name": "Cocoa",
  "adulterants": [
    {
      "name": "Starch",
      "purpose": "Increase weight for profit.",
      "test": [
        "Add iodine solution to cocoa powder.",
        "Observe blue coloration: confirms starch presence.",
        "Taste a pinch: pasty or thick texture indicates adulteration.",
        "Boil a small amount in water: sticky residue confirms starch.",
        "Smell carefully: chemical odor may be present."
      ],
      "observation": "Blue color with iodine and sticky texture indicates starch adulteration."
    },
    {
      "name": "Chicory Powder",
      "purpose": "Reduce cost by mixing cheaper substitute.",
      "test": [
        "Brew cocoa with hot water.",
        "Taste small portion: bitter flavor confirms chicory.",
        "Observe color: darker or muddy brown indicates adulteration.",
        "Smell carefully: earthy chemical odor may be present.",
        "Check residue after boiling: excessive sediment indicates chicory."
      ],
      "observation": "Bitter taste, darker color, and sediment indicate chicory adulteration."
    }
  ]
},
"butter": {
  "name": "Butter",
  "adulterants": [
    {
      "name": "Starch",
      "purpose": "Increase weight for profit.",
      "test": [
        "Mix small piece of butter with iodine solution.",
        "Observe blue coloration: confirms starch presence.",
        "Taste small amount: pasty texture indicates adulteration.",
        "Boil small sample: sticky residue confirms starch.",
        "Smell carefully: chemical odor may be present."
      ],
      "observation": "Blue color and pasty texture indicate starch adulteration."
    },
    {
      "name": "Vanaspati",
      "purpose": "Reduce cost by replacing ghee content.",
      "test": [
        "Heat small sample of butter.",
        "Observe melting and color: unnatural texture confirms adulteration.",
        "Taste small portion: unusual flavor indicates vanaspati.",
        "Smell carefully: chemical odor may be present.",
        "Compare with pure butter: noticeable difference confirms adulteration."
      ],
      "observation": "Unnatural texture and flavor indicate vanaspati adulteration."
    }
  ]
},
"honey": {
  "name": "Honey",
  "adulterants": [
    {
      "name": "Sugar Syrup",
      "purpose": "Increase volume of honey for profit.",
      "test": [
        "Take 1 teaspoon of honey in a glass of water.",
        "Stir slowly and observe: pure honey forms lumps, syrup dissolves quickly.",
        "Smell carefully: overly sweet syrupy odor indicates adulteration.",
        "Taste a small drop: unusually sharp sweetness confirms sugar syrup.",
        "Observe residue after settling: syrup mixes completely, honey settles slowly."
      ],
      "observation": "Quick dissolution and sharp sweet taste indicate sugar syrup adulteration."
    },
    {
      "name": "Chalk Powder",
      "purpose": "Increase weight for profit.",
      "test": [
        "Mix 1 teaspoon of honey in warm water.",
        "Stir thoroughly and let sit 2–3 minutes.",
        "Observe bottom of glass: white residue indicates chalk.",
        "Taste a small drop: gritty texture confirms adulteration.",
        "Smell carefully: chalky odor may be noticed."
      ],
      "observation": "White residue and gritty texture indicate chalk adulteration."
    }
  ]
}
};

