// Everything she shouts, and what she makes of whatever comes back.
// A shout can only be answered with its own end, letters only, or with nothing.

export const letters = s => s.toUpperCase().replace(/[^A-Z]/g, '');
export const start = () => ({ at: 'hello', tries: 0, been: [], boot: true, hat: true, dry: true, biscuit: true, said: [] });

const go = (say, to, more = {}) => ({ say, to, ...more });
const again = say => ({ say });

const vague = [
  '"{X}." I\'m none the wiser.',
  '"{X}"? Say it again, slower.',
  'I got "{X}". Is that Latin?',
  '"{X}." You\'re mumbling.',
];
const one = [
  '"{X}"? Is that it?',
  'Just "{X}"? Don\'t strain yourself.',
];

export const hill = {
  hello: {
    see: 'New Year\'s Eve, half past three. There\'s a woman up here in the fog.',
    shout: 'HELLO?',
    hear: {
      HELLO: go('Oh, thank goodness. I\'ve been talking to a sheep.', 'there'),
      ELLO: go('\'Ello yourself.', 'there'),
      LO: go('Low? I\'m not low enough. That\'s the trouble.', 'there'),
      O: go('Oh? Is that all I get?', 'there'),
    },
    other: 'there',
    quiet: go('No. Didn\'t think so.', 'there'),
  },
  there: {
    see: 'She can\'t see her own boots. You can see the whole hill.',
    shout: 'IS SOMEBODY THERE?',
    hear: {
      SOMEBODYTHERE: go('Somebody! Good. Somebody will do.', 'edge'),
      BODYTHERE: go('A body? Where? No. Don\'t tell me.', 'edge'),
      THERE: go('There? Where\'s there?', 'edge'),
      HERE: go('Here! Right. Wherever that is.', 'edge'),
    },
    other: 'edge',
    quiet: go('Fine. I\'ll talk to myself. I\'m used to it.', 'edge'),
  },
  edge: {
    see: 'One more step and there isn\'t any hill.',
    shout: 'IS THIS THE EDGE, DO YOU KNOW?',
    hear: {
      THISTHEEDGEDOYOUKNOW: go('This is the edge! Right. Backwards, Nell. Nicely.', 'fork'),
      THEEDGEDOYOUKNOW: go('The edge! Right. Backwards, Nell. Nicely.', 'fork'),
      EDGEDOYOUKNOW: go('Edge! Right. Backwards, Nell. Nicely.', 'fork'),
      DOYOUKNOW: again('Do I know? No! That\'s why I\'m shouting.'),
      YOUKNOW: again('I don\'t know. I\'d like to.'),
      KNOW: go('No? Lovely. ... That was a stone. It fell for a long time. You said NO.', 'fork', { act: 'She steps out, and steps back a good deal faster.', slip: true }),
      NOW: again('Now? Now what?'),
      OW: again('Ow? Have you hurt yourself?'),
    },
    quiet: go('I\'ll throw a biscuit and see... I didn\'t hear it land.', 'fork', { act: 'She goes backwards, on her hands and knees.' }),
  },
  fork: {
    see: 'Left is the bog. Right is the gate.',
    shout: 'THE PATH SPLITS. I\'VE ONE BISCUIT LEFT.',
    hear: {
      ONEBISCUITLEFT: go('Yes, one. And you\'re not having it.', 'fork2'),
      BISCUITLEFT: go('Yes, one. And you\'re not having it.', 'fork2'),
      ITLEFT: go('It left? What left?', 'fork2'),
      LEFT: go('Left! Left it is.', 'bog', { act: 'Off she goes, left.' }),
      EFT: go('An eft? That\'s a newt. Why would I want a newt?', 'fork2'),
    },
    other: 'fork2',
    quiet: go('No opinion. All right.', 'fork2', { act: 'She stays where she is.' }),
  },
  bog: {
    see: 'It\'s up to her knees and it\'s in no hurry.',
    shout: 'IT\'S A BOG! DO I PUSH ON, OR GO BACK?',
    hear: {
      PUSHONORGOBACK: again('Which?'),
      ORGOBACK: go('Back! Yes. ... That\'s one boot it\'s keeping.', 'fork2', { set: { boot: false } }),
      GOBACK: go('Back! Yes. ... That\'s one boot it\'s keeping.', 'fork2', { set: { boot: false } }),
      BACK: go('Back! Yes. ... That\'s one boot it\'s keeping.', 'fork2', { set: { boot: false } }),
      ACK: again('Ack is about the size of it.'),
    },
    quiet: go('Back, then. I\'ll decide. ... That\'s one boot it\'s keeping.', 'fork2', { set: { boot: false } }),
  },
  fork2: {
    see: 'Left is still the bog. Right is still the gate.',
    shout: 'THIS FOG GAVE ME A FRIGHT.',
    hear: {
      AFRIGHT: again('Yes, a fright. No need to rub it in.'),
      FRIGHT: again('Yes, a fright. No need to rub it in.'),
      RIGHT: go('Right! Right it is.', 'ram', { act: 'She finds the gate with her stomach.' }),
    },
    quiet: s => s.been.includes('bog')
      ? go('Well, it isn\'t left. I know that much.', 'ram', { act: 'She goes right, one boot at a time.' })
      : go('Left, then. I\'ve always been lucky with left.', 'bog', { act: 'She hasn\'t.' }),
  },
  ram: {
    see: 'There\'s a ram in this field. He\'s heard her. She hasn\'t heard him.',
    shout: 'I\'D GIVE ANYTHING FOR A TRAM.',
    hear: {
      ATRAM: go('A tram? Up here? Wait for me!', 'ice', { act: 'She runs at it with her arm out. It isn\'t a tram.', set: { hat: false } }),
      TRAM: go('A tram? Up here? Wait for me!', 'ice', { act: 'She runs at it with her arm out. It isn\'t a tram.', set: { hat: false } }),
      RAM: go('Ram? ... Oh. Hello. I\'ll just go round by the wall.', 'ice', { act: 'They look at each other all the way round.' }),
      AM: again('You am? You am what?'),
    },
    quiet: go('That was not a sheep. And he\'s got my hat.', 'ice', { act: 'She crosses the field quicker than she meant to.', set: { hat: false } }),
  },
  ice: {
    see: 'That isn\'t a field. That\'s the tarn, with a skin on it.',
    shout: 'LOVELY FLAT BIT HERE. ANY ADVICE?',
    hear: {
      ANYADVICE: again('Yes, advice. That\'s the thing I\'m after.'),
      ADVICE: again('Yes, advice. That\'s the thing I\'m after.'),
      VICE: again('Vice? In this weather?'),
      ICE: go('Ice? ... Ice! Round the side, then.', 'road', { act: 'She goes round the side, holding on to the reeds.' }),
    },
    quiet: s => go(s.boot ? 'Well. That\'s one wet foot.' : 'Well. That\'s one wet foot, and it was the one with the boot on.', 'road', { act: 'She gets four steps out. The fifth goes through.', set: { dry: false } }),
  },
  road: {
    see: 'The road, at last. The gritter\'s on it, and it can\'t see her either.',
    shout: 'A ROAD! I CAN\'T WAIT TO GET OUT OF THIS TOP.',
    hear: {
      OUTOFTHISTOP: again('Steady on. When I\'m home.'),
      THISTOP: again('Yes, this one. It\'s soaking.'),
      HISTOP: again('His top? Whose top?'),
      ISTOP: go('I stop? All right. I stop.', 'name', { act: 'The gritter goes by where she would have been, and pulls up.', stop: true }),
      STOP: go('Stop? Why would I st-', 'name', { act: 'The gritter goes by where she would have been, and pulls up.', stop: true }),
      TOP: again('The top? I\'ve just come from the top.'),
      OP: again('An op? I\'m only cold.'),
    },
    quiet: go('He\'s stopped. He isn\'t happy, but he\'s stopped.', 'name', { act: 'Brakes. Salt everywhere.' }),
  },
  name: {
    see: 'There\'s a seat for her, with the heater on. She doesn\'t get in yet.',
    shout: 'HANG ON! WHAT\'S YOUR NAME?',
    hear: {
      YOURNAME: go('Mine? Nell. I did ask first.', 'who'),
      NAME: go('Name. That\'s unusual. I\'m Nell.', 'who'),
      AME: go('Amy? Hello, Amy. I\'m Nell.', 'who'),
      ME: go('Me? Well, I knew it was you. I\'m Nell.', 'who'),
    },
    other: 'who',
    quiet: go('Shy. That\'s all right. I\'m Nell.', 'who'),
  },
  who: {
    see: 'She\'s looking straight at you. She still can\'t see you.',
    shout: 'ARE YOU A PERSON, OR JUST AN ECHO?',
    hear: {
      PERSONORJUSTANECHO: again('Well, which?'),
      ORJUSTANECHO: go('Just an echo. I did wonder. You never once said a thing I hadn\'t started.', 'down'),
      JUSTANECHO: go('Just an echo. I did wonder. You never once said a thing I hadn\'t started.', 'down'),
      ANECHO: go('An echo. I did wonder. You never once said a thing I hadn\'t started.', 'down'),
      ECHO: go('Echo. I did wonder. You never once said a thing I hadn\'t started.', 'down'),
      HO: again('Ho? You\'re a week late for that.'),
      O: again('Oh? Oh what?'),
    },
    quiet: go('Gone quiet. That\'s an answer.', 'down'),
  },
  down: {
    see: 'The driver has turned his radio off to listen.',
    shout: 'SO I GOT MYSELF DOWN.',
    hear: {
      SOIGOTMYSELFDOWN: go('I did, didn\'t I?', 'year'),
      IGOTMYSELFDOWN: go('I did, didn\'t I?', 'year'),
      GOTMYSELFDOWN: go('I did, didn\'t I?', 'year'),
      MYSELFDOWN: go('Myself. Yes. I did, didn\'t I?', 'year'),
      SELFDOWN: go('Myself. Yes. I did, didn\'t I?', 'year'),
      ELFDOWN: go('An elf? No. I\'d have noticed an elf.', 'year'),
      DOWN: go('Down. Yes. All the way.', 'year'),
      OWN: go('On my own. Well, well.', 'year'),
    },
    other: 'year',
    quiet: go('I\'ll say it again when I\'m warm.', 'year'),
  },
  year: {
    see: 'She\'s got one foot in the cab.',
    shout: 'HAPPY NEW YEAR!',
    hear: {
      HAPPYNEWYEAR: go('And you.', 'end'),
      NEWYEAR: go('New year. Yes. Go on, then.', 'end'),
      YEAR: go('Yeah. It was, a bit.', 'end'),
      EAR: go('My ear? Frozen. Goodnight.', 'end'),
    },
    other: 'end',
    quiet: go('Then I\'ll say it for both of us.', 'end'),
  },
};

// tail is the letters given back, or '' for silence. Changes s and returns what she says.
const whole = [
  'Yes. That\'s what I said.',
  'I know. I was there.',
  'Good, we agree. Now what?',
  'Word for word. Not a lot of help.',
];

export function answer(s, tail) {
  const n = hill[s.at], all = letters(n.shout);
  if (tail && !all.endsWith(tail)) throw new Error('an echo can\'t say ' + tail);
  const quiet = () => typeof n.quiet === 'function' ? n.quiet(s) : n.quiet;
  let r = tail ? n.hear[tail] : quiet();
  if (!r) {
    const from = tail.length === 1 ? one : vague;
    const say = (tail === all ? whole : from)[s.said.length % (tail === all ? whole : from).length].replace('{X}', tail);
    r = { say, to: n.other };
  }
  s.said.push({ at: s.at, tail });
  s.tries++;
  // Third muddle in a row: she gives up on you and decides for herself.
  if (!r.to && s.tries >= 3) { const q = quiet(); r = { ...q, say: 'Never mind. ' + q.say }; }
  const out = { say: r.say, act: r.act || '', moved: !!r.to, stop: !!r.stop, slip: !!r.slip };
  Object.assign(s, r.set);
  if (r.to) {
    if (!s.been.includes(s.at)) s.been.push(s.at);
    s.at = r.to; s.tries = 0;
  }
  return out;
}

export function home(s) {
  const got = [s.boot ? 'both boots' : 'one boot', s.hat ? 'her hat' : 'no hat', s.dry ? 'dry feet' : 'one wet foot', 'a biscuit'];
  return 'She got home with ' + got.slice(0, -1).join(', ') + ' and ' + got.at(-1) + '.';
}
