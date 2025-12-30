import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, Shield, AlertTriangle, Zap, Activity, Clock, Database } from "lucide-react";

interface NetworkFeatures {
  packetSize: number;
  ttl: number;
  protocol: string;
  flowDuration: number;
  packetRate: number;
  byteRate: number;
}

interface PredictionResult {
  model: string;
  prediction: "normal" | "attack";
  confidence: number;
  color: string;
}

const AttackSimulator = () => {
  const [features, setFeatures] = useState<NetworkFeatures>({
    packetSize: 512,
    ttl: 64,
    protocol: "TCP",
    flowDuration: 1000,
    packetRate: 100,
    byteRate: 51200,
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<PredictionResult[] | null>(null);
  const [analysisStep, setAnalysisStep] = useState(0);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setResults(null);
    setAnalysisStep(0);

    try {
      // Simulate analysis steps for visual feedback
      for (let i = 1; i <= 3; i++) {
        setAnalysisStep(i);
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
      
      setAnalysisStep(4);

      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(features),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data: PredictionResult[] = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Failed to analyze traffic:", error);
      // Optional: Add toast notification here
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetSimulator = () => {
    setResults(null);
    setAnalysisStep(0);
    setFeatures({
      packetSize: 512,
      ttl: 64,
      protocol: "TCP",
      flowDuration: 1000,
      packetRate: 100,
      byteRate: 51200,
    });
  };

  const loadAttackSample = () => {
    setFeatures({
      packetSize: 40,
      ttl: 1,
      protocol: "ICMP",
      flowDuration: 50,
      packetRate: 1000,
      byteRate: 40000,
    });
    setResults(null);
  };

  const analysisSteps = [
    "Extracting packet features...",
    "Normalizing data vectors...",
    "Running ML classifiers...",
    "Generating predictions...",
  ];

  return (
    <section id="simulator" className="py-20 bg-background relative overflow-hidden">
      
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <motion.div
        className="absolute top-40 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-mono text-accent">Interactive Demo</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Attack Detection <span className="text-gradient-cyber">Simulator</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Input network traffic features and watch the ML models classify them in real-time
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="cyber-card p-6"
            >
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                Network Traffic Features
              </h3>

              <div className="space-y-5">
                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-muted-foreground">Packet Size (bytes)</label>
                    <span className="font-mono text-primary">{features.packetSize}</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="1500"
                    value={features.packetSize}
                    onChange={(e) => setFeatures({ ...features, packetSize: Number(e.target.value) })}
                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>20 (suspicious)</span>
                    <span>1500 (max)</span>
                  </div>
                </div>

                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-muted-foreground">Time To Live (TTL)</label>
                    <span className="font-mono text-primary">{features.ttl}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="255"
                    value={features.ttl}
                    onChange={(e) => setFeatures({ ...features, ttl: Number(e.target.value) })}
                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>1 (anomaly)</span>
                    <span>255</span>
                  </div>
                </div>

                
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Protocol</label>
                  <div className="flex gap-2">
                    {["TCP", "UDP", "ICMP"].map((proto) => (
                      <button
                        key={proto}
                        onClick={() => setFeatures({ ...features, protocol: proto })}
                        className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                          features.protocol === proto
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {proto}
                      </button>
                    ))}
                  </div>
                </div>

                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-muted-foreground">Flow Duration (ms)</label>
                    <span className="font-mono text-primary">{features.flowDuration}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="5000"
                    value={features.flowDuration}
                    onChange={(e) => setFeatures({ ...features, flowDuration: Number(e.target.value) })}
                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>

                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-muted-foreground">Packets/Second</label>
                    <span className="font-mono text-primary">{features.packetRate}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="2000"
                    value={features.packetRate}
                    onChange={(e) => setFeatures({ ...features, packetRate: Number(e.target.value) })}
                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>1</span>
                    <span>2000 (flood)</span>
                  </div>
                </div>
              </div>

              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={runAnalysis}
                  disabled={isAnalyzing}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <Activity className="w-5 h-5 animate-pulse" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                  {isAnalyzing ? "Analyzing..." : "Analyze Traffic"}
                </button>
                <button
                  onClick={loadAttackSample}
                  className="px-4 py-3 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors"
                  title="Load attack sample"
                >
                  <AlertTriangle className="w-5 h-5" />
                </button>
                <button
                  onClick={resetSimulator}
                  className="px-4 py-3 bg-secondary text-muted-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="cyber-card p-6"
            >
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent" />
                Model Predictions
              </h3>

              
              <AnimatePresence mode="wait">
                {isAnalyzing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {analysisSteps.map((step, index) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{
                          opacity: analysisStep > index ? 1 : 0.3,
                          x: 0,
                        }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono ${
                            analysisStep > index
                              ? "bg-accent text-accent-foreground"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {analysisStep > index ? "✓" : index + 1}
                        </div>
                        <span
                          className={`text-sm ${
                            analysisStep > index ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {step}
                        </span>
                        {analysisStep === index + 1 && (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Clock className="w-4 h-4 text-primary" />
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                
                {results && !isAnalyzing && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    {results.map((result, index) => (
                      <motion.div
                        key={result.model}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.15 }}
                        className={`p-4 rounded-xl border ${
                          result.prediction === "attack"
                            ? "bg-destructive/10 border-destructive/30"
                            : "bg-accent/10 border-accent/30"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: result.color }}
                            />
                            <span className="font-semibold">{result.model}</span>
                          </div>
                          <div
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${
                              result.prediction === "attack"
                                ? "bg-destructive/20 text-destructive"
                                : "bg-accent/20 text-accent"
                            }`}
                          >
                            {result.prediction === "attack" ? (
                              <AlertTriangle className="w-4 h-4" />
                            ) : (
                              <Shield className="w-4 h-4" />
                            )}
                            {result.prediction.toUpperCase()}
                          </div>
                        </div>

                        <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${result.confidence}%` }}
                            transition={{ duration: 0.8, delay: index * 0.15 }}
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{ backgroundColor: result.color }}
                          />
                        </div>
                        <div className="flex justify-between mt-1">
                          <span className="text-xs text-muted-foreground">Confidence</span>
                          <span className="text-xs font-mono" style={{ color: result.color }}>
                            {result.confidence.toFixed(1)}%
                          </span>
                        </div>
                      </motion.div>
                    ))}

                    
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="mt-6 p-4 rounded-xl bg-secondary/50 border border-border"
                    >
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Ensemble Decision
                      </h4>
                      <div className="flex items-center gap-3">
                        {results.filter((r) => r.prediction === "attack").length >= 2 ? (
                          <>
                            <AlertTriangle className="w-8 h-8 text-destructive" />
                            <div>
                              <div className="text-lg font-bold text-destructive">
                                ATTACK DETECTED
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Majority vote: Potential MitM attack identified
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <Shield className="w-8 h-8 text-accent" />
                            <div>
                              <div className="text-lg font-bold text-accent">NORMAL TRAFFIC</div>
                              <div className="text-sm text-muted-foreground">
                                Majority vote: Traffic appears legitimate
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                
                {!results && !isAnalyzing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-64 text-center"
                  >
                    <Activity className="w-16 h-16 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">
                      Adjust network features and click
                      <br />
                      <span className="text-primary font-semibold">Analyze Traffic</span> to see
                      predictions
                    </p>
                    <p className="text-xs text-muted-foreground mt-4">
                      Tip: Click the ⚠️ button to load attack sample data
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AttackSimulator;
