import { useEffect, useState, useCallback } from 'react';

interface Spark {
  id: number;
  progress: number;
  pathId: string;
  type: 'request' | 'response' | 'event';
  color: string;
  size: number;
}

interface Node {
  id: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
  type: 'service' | 'gateway' | 'database' | 'cache' | 'queue' | 'client';
  label: string;
  subLabel?: string;
  active: boolean;
  glowIntensity: number;
}

const HeroDiagram = () => {
  const [nodes, setNodes] = useState<Node[]>([
    // Client Layer - increased sizes and spacing
    { id: 'web', x: 180, y: 200, radius: 40, type: 'client', label: 'Web Client', active: false, glowIntensity: 0 },
    { id: 'mobile', x: 180, y: 320, radius: 40, type: 'client', label: 'Mobile App', active: false, glowIntensity: 0 },
    // Gateway Layer - larger dimensions
    { id: 'gateway', x: 450, y: 260, width: 120, height: 80, type: 'gateway', label: 'API Gateway', subLabel: 'Load Balancer', active: false, glowIntensity: 0 },
    // Microservices Layer - increased sizes and better spacing
    { id: 'user-service', x: 750, y: 180, width: 140, height: 90, type: 'service', label: 'User Service', subLabel: 'Auth & Profile', active: false, glowIntensity: 0 },
    { id: 'order-service', x: 750, y: 300, width: 140, height: 90, type: 'service', label: 'Order Service', subLabel: 'Business Logic', active: false, glowIntensity: 0 },
    { id: 'payment-service', x: 750, y: 420, width: 140, height: 90, type: 'service', label: 'Payment Service', subLabel: 'Transactions', active: false, glowIntensity: 0 },
    { id: 'notification-service', x: 750, y: 540, width: 140, height: 90, type: 'service', label: 'Notification Service', subLabel: 'Events & Alerts', active: false, glowIntensity: 0 },
    // Data Layer - larger database nodes
    { id: 'postgres', x: 1050, y: 220, width: 110, height: 70, type: 'database', label: 'PostgreSQL', subLabel: 'Primary DB', active: false, glowIntensity: 0 },
    { id: 'mongodb', x: 1050, y: 330, width: 110, height: 70, type: 'database', label: 'MongoDB', subLabel: 'Document Store', active: false, glowIntensity: 0 },
    { id: 'redis', x: 1050, y: 440, width: 110, height: 70, type: 'cache', label: 'Redis', subLabel: 'Cache & Session', active: false, glowIntensity: 0 },
    // Message Queue - larger size
    { id: 'kafka', x: 900, y: 650, width: 150, height: 80, type: 'queue', label: 'Apache Kafka', subLabel: 'Event Streaming', active: false, glowIntensity: 0 },
  ]);

  const [sparks, setSparks] = useState<Spark[]>([]);

  const [connections] = useState([
    // Client to Gateway - updated paths for new positions
    { from: 'web', to: 'gateway', pathId: 'web-gateway', d: 'M 220 200 Q 320 220 390 260' },
    { from: 'mobile', to: 'gateway', pathId: 'mobile-gateway', d: 'M 220 320 Q 320 300 390 280' },
    // Gateway to Services
    { from: 'gateway', to: 'user-service', pathId: 'gateway-user', d: 'M 510 240 Q 620 210 680 180' },
    { from: 'gateway', to: 'order-service', pathId: 'gateway-order', d: 'M 510 260 Q 620 280 680 300' },
    { from: 'gateway', to: 'payment-service', pathId: 'gateway-payment', d: 'M 510 280 Q 620 350 680 420' },
    // Services to Databases
    { from: 'user-service', to: 'postgres', pathId: 'user-postgres', d: 'M 820 180 Q 920 200 995 220' },
    { from: 'order-service', to: 'mongodb', pathId: 'order-mongodb', d: 'M 820 300 Q 920 315 995 330' },
    { from: 'payment-service', to: 'postgres', pathId: 'payment-postgres', d: 'M 820 420 Q 920 320 995 240' },
    // Services to Cache
    { from: 'user-service', to: 'redis', pathId: 'user-redis', d: 'M 820 200 Q 920 320 995 420' },
    { from: 'order-service', to: 'redis', pathId: 'order-redis', d: 'M 820 320 Q 920 380 995 440' },
    // Services to Kafka
    { from: 'order-service', to: 'kafka', pathId: 'order-kafka', d: 'M 770 390 Q 820 520 850 610' },
    { from: 'payment-service', to: 'kafka', pathId: 'payment-kafka', d: 'M 780 510 Q 830 580 850 630' },
    { from: 'notification-service', to: 'kafka', pathId: 'notification-kafka', d: 'M 780 590 Q 830 620 850 650' },
    // Kafka to Notification Service (reverse flow)
    { from: 'kafka', to: 'notification-service', pathId: 'kafka-notification', d: 'M 850 650 Q 830 620 780 590' },
  ]);

  const createSpark = useCallback((pathId: string, type: 'request' | 'response' | 'event' = 'request') => {
    const colors = {
      request: '#3b82f6', // blue
      response: '#10b981', // green
      event: '#f59e0b', // amber
    };
    const sizes = {
      request: 8, // increased spark sizes
      response: 7,
      event: 10,
    };

    const id = Date.now() + Math.random();
    const newSpark: Spark = {
      id,
      progress: 0,
      pathId,
      type,
      color: colors[type],
      size: sizes[type],
    };

    setSparks(prev => [...prev, newSpark]);

    const interval = setInterval(() => {
      setSparks(prev =>
        prev.map(s => (s.id === id ? { ...s, progress: Math.min(s.progress + 0.015, 1) } : s))
      );
    }, 40);

    setTimeout(() => {
      clearInterval(interval);
      setSparks(prev => prev.filter(s => s.id !== id));
    }, 4000);

    return id;
  }, []);

  const activateNode = useCallback((nodeId: string, intensity: number = 1) => {
    setNodes(prev =>
      prev.map(node =>
        node.id === nodeId
          ? { ...node, active: true, glowIntensity: intensity }
          : node
      )
    );
    setTimeout(() => {
      setNodes(prev =>
        prev.map(node =>
          node.id === nodeId
            ? { ...node, active: false, glowIntensity: 0 }
            : node
        )
      );
    }, 1500);
  }, []);

  // Simulate complex microservice interactions
  useEffect(() => {
    const scenarios = [
      // User login flow
      () => {
        activateNode('web', 0.8);
        setTimeout(() => {
          createSpark('web-gateway', 'request');
          activateNode('gateway', 1);
        }, 200);
        setTimeout(() => {
          createSpark('gateway-user', 'request');
          activateNode('user-service', 1.2);
        }, 800);
        setTimeout(() => {
          createSpark('user-postgres', 'request');
          activateNode('postgres', 0.9);
        }, 1400);
        setTimeout(() => {
          createSpark('user-redis', 'request');
          activateNode('redis', 0.8);
        }, 1600);
      },
      // Order processing flow
      () => {
        activateNode('mobile', 0.8);
        setTimeout(() => {
          createSpark('mobile-gateway', 'request');
          activateNode('gateway', 1);
        }, 200);
        setTimeout(() => {
          createSpark('gateway-order', 'request');
          activateNode('order-service', 1.2);
        }, 800);
        setTimeout(() => {
          createSpark('order-mongodb', 'request');
          activateNode('mongodb', 1);
        }, 1400);
        setTimeout(() => {
          createSpark('order-kafka', 'event');
          activateNode('kafka', 1.5);
        }, 1800);
        setTimeout(() => {
          createSpark('kafka-notification', 'event');
          activateNode('notification-service', 1.1);
        }, 2200);
      },
      // Payment processing
      () => {
        activateNode('web', 0.8);
        setTimeout(() => {
          createSpark('web-gateway', 'request');
          activateNode('gateway', 1);
        }, 200);
        setTimeout(() => {
          createSpark('gateway-payment', 'request');
          activateNode('payment-service', 1.3);
        }, 800);
        setTimeout(() => {
          createSpark('payment-postgres', 'request');
          activateNode('postgres', 1);
        }, 1400);
        setTimeout(() => {
          createSpark('payment-kafka', 'event');
          activateNode('kafka', 1.2);
        }, 1800);
      },
    ];

    const runScenario = () => {
      const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
      scenario();
    };

    runScenario();
    const interval = setInterval(runScenario, 4000);
    return () => clearInterval(interval);
  }, [createSpark, activateNode]);

  const getNodeStyle = (node: Node) => {
    const baseClasses = "transition-all duration-300 drop-shadow-md";
    if (node.active) {
      switch (node.type) {
        case 'service':
          return `${baseClasses} fill-blue-500 stroke-blue-600 shadow-lg shadow-blue-400/50`;
        case 'gateway':
          return `${baseClasses} fill-purple-500 stroke-purple-600 shadow-lg shadow-purple-400/50`;
        case 'database':
          return `${baseClasses} fill-green-500 stroke-green-600 shadow-lg shadow-green-400/50`;
        case 'cache':
          return `${baseClasses} fill-red-500 stroke-red-600 shadow-lg shadow-red-400/50`;
        case 'queue':
          return `${baseClasses} fill-yellow-500 stroke-yellow-600 shadow-lg shadow-yellow-400/50`;
        case 'client':
          return `${baseClasses} fill-indigo-500 stroke-indigo-600 shadow-lg shadow-indigo-400/50`;
        default:
          return `${baseClasses} fill-gray-500 stroke-gray-600`;
      }
    }
    return `${baseClasses} fill-white stroke-gray-300 hover:stroke-gray-400`;
  };

  const getSparkPosition = (spark: Spark) => {
    const pathEl = document.getElementById(spark.pathId);
    if (!(pathEl instanceof SVGPathElement)) return { x: 0, y: 0 };
    const length = pathEl.getTotalLength();
    const point = pathEl.getPointAtLength(spark.progress * length);
    return { x: point.x, y: point.y };
  };

  return (
    <div className="w-full p-6">
      {/* Much larger SVG container */}
      <div className="relative overflow-x-auto">
        <div className="inline-block min-w-full">
          <svg
            viewBox="0 0 1400 800"
            className="w-full h-auto min-h-[600px] lg:min-h-[700px]"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f3f4f6" strokeWidth="1" opacity="0.3" />
              </pattern>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="strongGlow">
                <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Connection lines - thicker for visibility */}
            {connections.map((conn) => (
              <path
                key={conn.pathId}
                id={conn.pathId}
                d={conn.d}
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="3"
                strokeDasharray="8,4"
                className="opacity-60"
              />
            ))}

            {/* Layer labels - larger text */}
            <text x="140" y="80" className="text-base fill-gray-500 font-semibold">CLIENT LAYER</text>
            <text x="420" y="80" className="text-base fill-gray-500 font-semibold">GATEWAY</text>
            <text x="720" y="80" className="text-base fill-gray-500 font-semibold">MICROSERVICES</text>
            <text x="1020" y="80" className="text-base fill-gray-500 font-semibold">DATA LAYER</text>

            {/* Nodes */}
            {nodes.map((node) => {
              if (node.radius) {
                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.radius}
                      className={getNodeStyle(node)}
                      strokeWidth="3"
                      filter={node.active ? "url(#glow)" : undefined}
                    />
                    <text
                      x={node.x}
                      y={node.y + node.radius + 25}
                      textAnchor="middle"
                      className="text-sm fill-gray-600 font-medium"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              } else {
                return (
                  <g key={node.id}>
                    <rect
                      x={node.x - (node.width || 0) / 2}
                      y={node.y - (node.height || 0) / 2}
                      width={node.width}
                      height={node.height}
                      rx="12"
                      className={getNodeStyle(node)}
                      strokeWidth="3"
                      filter={node.active ? "url(#strongGlow)" : undefined}
                    />
                    <text
                      x={node.x}
                      y={node.y - 8}
                      textAnchor="middle"
                      className="text-sm fill-gray-800 font-semibold"
                    >
                      {node.label}
                    </text>
                    {node.subLabel && (
                      <text
                        x={node.x}
                        y={node.y + 12}
                        textAnchor="middle"
                        className="text-sm fill-gray-500"
                      >
                        {node.subLabel}
                      </text>
                    )}
                  </g>
                );
              }
            })}

            {/* Sparks */}
            {sparks.map((spark) => {
              const pos = getSparkPosition(spark);
              return (
                <circle
                  key={spark.id}
                  cx={pos.x}
                  cy={pos.y}
                  r={spark.size}
                  fill={spark.color}
                  className="animate-pulse"
                  filter="url(#glow)"
                >
                  <animate
                    attributeName="opacity"
                    values="0.3;1;0.3"
                    dur="0.8s"
                    repeatCount="indefinite"
                  />
                </circle>
              );
            })}
          </svg>
        </div>

        {/* Mobile scroll hint */}
        <div className="mt-4 text-center text-sm text-gray-500 lg:hidden">
          🔍 Scroll horizontally to explore the full architecture
        </div>
      </div>

      {/* Info Panel */}
      <div className="mt-6 lg:absolute lg:top-6 lg:right-6 lg:mt-0">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-gray-200 max-w-sm mx-auto lg:mx-0">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Architecture Overview</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span>Spring Boot Microservices</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span>API Gateway (Spring Cloud)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Database Layer</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>Redis Cache</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span>Event Streaming</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroDiagram;