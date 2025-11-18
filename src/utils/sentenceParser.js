/**
 * Farklı cümle kalıplarını tanıyan parser
 */

const patterns = [
  {
    name: 'is_a',
    regex: /^(\w+)\s+is\s+a\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'is_a',
      object: match[2]
    }),
    example: 'Tom is a doctor'
  },
  {
    name: 'is_property',
    regex: /^(\w+)\s+is\s+(\w+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'is',
      object: match[2]
    }),
    example: 'Sky is blue'
  },
  {
    name: 'has',
    regex: /^(\w+)\s+has\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'has',
      object: match[2]
    }),
    example: 'John has car'
  },
  {
    name: 'located_in',
    regex: /^(\w+)\s+in\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'located_in',
      object: match[2]
    }),
    example: 'John in Istanbul'
  },
  {
    name: 'works_at',
    regex: /^(\w+)\s+works\s+at\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'works_at',
      object: match[2]
    }),
    example: 'Mary works at Google'
  },
  {
    name: 'lives_in',
    regex: /^(\w+)\s+lives\s+in\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'lives_in',
      object: match[2]
    }),
    example: 'Tom lives in Paris'
  },
  {
    name: 'belongs_to',
    regex: /^(\w+)\s+belongs\s+to\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'belongs_to',
      object: match[2]
    }),
    example: 'Book belongs to Alice'
  },
  {
    name: 'knows',
    regex: /^(\w+)\s+knows\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'knows',
      object: match[2]
    }),
    example: 'Bob knows Python'
  },
  {
    name: 'created',
    regex: /^(\w+)\s+created\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'created',
      object: match[2]
    }),
    example: 'Steve created Apple'
  },
  {
    name: 'owns',
    regex: /^(\w+)\s+owns\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'owns',
      object: match[2]
    }),
    example: 'Jeff owns Amazon'
  },
  {
    name: 'married_to',
    regex: /^(\w+)\s+married\s+to\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'married_to',
      object: match[2]
    }),
    example: 'John married to Jane'
  },
  {
    name: 'born_in',
    regex: /^(\w+)\s+born\s+in\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'born_in',
      object: match[2]
    }),
    example: 'Einstein born in Germany'
  },
  {
    name: 'part_of',
    regex: /^(\w+)\s+part\s+of\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'part_of',
      object: match[2]
    }),
    example: 'Wheel part of car'
  },
  {
    name: 'causes',
    regex: /^(\w+)\s+causes\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'causes',
      object: match[2]
    }),
    example: 'Smoking causes cancer'
  },
  {
    name: 'teaches',
    regex: /^(\w+)\s+teaches\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'teaches',
      object: match[2]
    }),
    example: 'Professor teaches Math'
  },
  {
    name: 'studies',
    regex: /^(\w+)\s+studies\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'studies',
      object: match[2]
    }),
    example: 'Alice studies Biology'
  },
  {
    name: 'contains',
    regex: /^(\w+)\s+contains\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'contains',
      object: match[2]
    }),
    example: 'Box contains toys'
  },
  {
    name: 'uses',
    regex: /^(\w+)\s+uses\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'uses',
      object: match[2]
    }),
    example: 'Developer uses JavaScript'
  }
];

const defaultPattern = {
  name: 'action',
  regex: /^(\w+)\s+(\w+)\s+(.+)$/i,
  extract: (match) => ({
    subject: match[1],
    predicate: match[2],
    object: match[3]
  }),
  example: 'John loves Mary'
};

export function parseSentence(sentence) {
  const trimmed = sentence.trim();
  
  for (const pattern of patterns) {
    const match = trimmed.match(pattern.regex);
    if (match) {
      return {
        ...pattern.extract(match),
        patternType: pattern.name
      };
    }
  }
  
  const match = trimmed.match(defaultPattern.regex);
  if (match) {
    return {
      ...defaultPattern.extract(match),
      patternType: defaultPattern.name
    };
  }
  
  return null;
}

export function getPatternExamples() {
  return [
    ...patterns.map(p => ({ type: p.name, example: p.example })),
    { type: defaultPattern.name, example: defaultPattern.example }
  ];
}

export function triplesToGraph(triples) {
  const nodes = [];
  const edges = [];
  const nodeMap = new Map();
  
  let nodeId = 0;
  
  const entities = new Set();
  triples.forEach(triple => {
    entities.add(triple.subject);
    entities.add(triple.object);
  });
  
  const entityArray = Array.from(entities);
  const centerX = 300;
  const centerY = 250;
  const radius = Math.max(150, entityArray.length * 30);
  
  entityArray.forEach((entity, index) => {
    const angle = (2 * Math.PI * index) / entityArray.length - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    
    const id = `node-${nodeId++}`;
    nodeMap.set(entity, id);
    
    let count = 0;
    triples.forEach(t => {
      if (t.subject === entity) count++;
      if (t.object === entity) count++;
    });
    
    nodes.push({
      id,
      data: { label: `${entity} (${count})` },
      position: { x, y },
      style: {
        background: count > 1 ? '#1976d2' : '#e3f2fd',
        border: count > 1 ? '3px solid #1565c0' : '2px solid #1976d2',
        borderRadius: '8px',
        padding: '10px',
        fontSize: '14px',
        fontWeight: 'bold',
        minWidth: '80px',
        textAlign: 'center',
        color: count > 1 ? '#fff' : '#1976d2'
      }
    });
  });
  
  triples.forEach((triple, index) => {
    edges.push({
      id: `edge-${index}`,
      source: nodeMap.get(triple.subject),
      target: nodeMap.get(triple.object),
      label: triple.predicate,
      animated: true,
      style: { 
        stroke: '#1976d2', 
        strokeWidth: 2 
      },
      labelStyle: { 
        fill: '#1565c0', 
        fontWeight: 'bold',
        fontSize: '11px'
      },
      labelBgStyle: { 
        fill: '#e3f2fd',
        fillOpacity: 0.9
      }
    });
  });
  
  return { nodes, edges };
}