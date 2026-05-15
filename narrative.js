const storyData = {
    "start": {
        "text": "The storm was always there, for as long as I can remember. Not arriving, not leaving, just sitting beyond the edges of everything I knew.",
        "status": "Beyond the Edges",
        "class": "",
        "choices": [
            { "text": "Watch the storm", "next": "waiting" },
            { "text": "Seek shelter", "next": "circles_intro" }
        ]
    },
    "waiting": {
        "text": "It didn’t behave like the storms in stories. It didn’t need to. It just waited quietly, like it had all the time in the world, and I was the one running out of it.",
        "status": "In the Watch",
        "class": "",
        "choices": [
            { "text": "Does it notice me?", "next": "noticing" },
            { "text": "I need to be careful", "next": "circles_intro" }
        ]
    },
    "noticing": {
        "text": "Sometimes I thought it might be coming for me. Other times I thought it didn’t even notice I existed. I never really found out which one was true.",
        "status": "Insignificant",
        "class": "",
        "choices": [
            { "text": "Draw a circle", "next": "circles_intro" }
        ]
    },
    "circles_intro": {
        "text": "I learned to draw circles. At first they were small. Careful things. A chalk line on stone, a mark on the floor, something I could point to and say: this is where I stop; this is where I am safe.",
        "status": "Drawing the Line",
        "class": "state-inner",
        "choices": [
            { "text": "Stay inside", "next": "stillness" },
            { "text": "Expand the boundary", "next": "second_circle" }
        ]
    },
    "stillness": {
        "text": "Inside that first circle, nothing could reach me. Not the storm, not change, not even the parts of me that kept pressing quietly against the inside of the line, asking to be let out.",
        "status": "The Inner Circle",
        "class": "state-inner",
        "choices": [
            { "text": "Being safe means being still", "next": "safety_cost" },
            { "text": "Let yourself out", "next": "second_circle" }
        ]
    },
    "safety_cost": {
        "text": "But after a while stillness stopped feeling like safety. It started to feel like I had gone too far inside myself and lost track of everything else. Like I was protecting myself from the storm and from living at the same time.",
        "status": "The Cost of Stillness",
        "class": "state-inner",
        "choices": [
            { "text": "Draw a second circle", "next": "second_circle" }
        ]
    },
    "second_circle": {
        "text": "I made the second circle. Not around me, but around the first one. It was larger, less certain, not something I really drew once and kept, but something I kept choosing again and again.",
        "status": "The Outer Bound",
        "class": "state-inner-outer",
        "choices": [
            { "text": "Step Inward", "next": "inward" },
            { "text": "Step Outward", "next": "outward" }
        ]
    },
    "inward": {
        "text": "When I stepped inward, I could breathe again. The silence was absolute, a space between the world and the wall I built for myself.",
        "status": "Inward Breath",
        "class": "state-inner",
        "choices": [
            { "text": "Step Outward", "next": "outward" },
            { "text": "Reflect", "next": "in_between" }
        ]
    },
    "outward": {
        "text": "When I stepped outward, I could feel again. The air was colder here, more alive. The storm was close enough that I always knew it was there.",
        "status": "Outward Feeling",
        "class": "state-outer",
        "choices": [
            { "text": "Step Inward", "next": "inward" },
            { "text": "Reflect", "next": "in_between" }
        ]
    },
    "in_between": {
        "text": "The space between the two circles became where I ended up living. Not fully safe, not fully exposed, just somewhere in between. Figuring myself out there in small steps.",
        "status": "The Space Between",
        "class": "state-inner-outer",
        "choices": [
            { "text": "Look at the storm", "next": "watching_storm" }
        ]
    },
    "watching_storm": {
        "text": "The storm never really touched either circle. Sometimes it felt like it was watching more than threatening, like it was waiting to see what I would do with myself.",
        "status": "Observed",
        "class": "state-inner-outer",
        "choices": [
            { "text": "What is a circle?", "next": "realization" }
        ]
    },
    "realization": {
        "text": "I used to think a circle was a wall, now I think it’s just something you draw when things get too loud or too quiet and you need a way to stay in one piece.",
        "status": "Holding Together",
        "class": "state-inner-outer",
        "choices": [
            { "text": "I'm still here", "next": "final" }
        ]
    },
    "final": {
        "text": "Not to keep the storm out. Just to remind myself, I’m still here inside it.",
        "status": "Centered",
        "class": "state-inner-outer",
        "choices": [
            { "text": "Draw it again", "next": "start" }
        ]
    }
};
