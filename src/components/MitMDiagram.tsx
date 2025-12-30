import { motion } from "framer-motion";
import { Smartphone, Server, UserX, ArrowRight, Lock, Unlock } from "lucide-react";

const MitMDiagram = () => {
  return (
    <section id="mitm" className="py-20 relative overflow-hidden">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Understanding <span className="text-destructive">MitM Attacks</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A Man-in-the-Middle attack occurs when an attacker secretly intercepts 
            and potentially alters communications between two parties
          </p>
        </motion.div>

        
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="cyber-card p-8"
          >
            <div className="flex items-center gap-2 mb-6">
              <Lock className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-semibold text-accent">Normal Communication</h3>
            </div>
            
            <div className="flex items-center justify-between py-8">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-2 cyber-glow-lime">
                  <Smartphone className="w-8 h-8 text-accent" />
                </div>
                <span className="text-sm text-muted-foreground">IoT Device</span>
              </div>
              
              <div className="flex-1 mx-4 relative">
                <div className="h-1 bg-accent/30 rounded relative overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 w-8 bg-accent rounded"
                    animate={{ x: [0, 150, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <div className="absolute top-4 left-1/2 -translate-x-1/2 text-xs text-muted-foreground font-mono">
                  Encrypted Data
                </div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-2 cyber-glow-lime">
                  <Server className="w-8 h-8 text-accent" />
                </div>
                <span className="text-sm text-muted-foreground">Server</span>
              </div>
            </div>
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="cyber-card p-8 border-destructive/30 threat-gradient"
          >
            <div className="flex items-center gap-2 mb-6">
              <Unlock className="w-5 h-5 text-destructive" />
              <h3 className="text-xl font-semibold text-destructive">MitM Attack</h3>
            </div>
            
            <div className="flex items-center justify-between py-8 relative">
              <div className="flex flex-col items-center z-10">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2">
                  <Smartphone className="w-8 h-8 text-muted-foreground" />
                </div>
                <span className="text-sm text-muted-foreground">IoT Device</span>
              </div>
              
              <ArrowRight className="w-6 h-6 text-destructive/50" />
              
              <motion.div 
                className="flex flex-col items-center z-10"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div className="w-20 h-20 rounded-full bg-destructive/20 flex items-center justify-center mb-2 pulse-threat">
                  <UserX className="w-10 h-10 text-destructive" />
                </div>
                <span className="text-sm text-destructive font-semibold">Attacker</span>
              </motion.div>
              
              <ArrowRight className="w-6 h-6 text-destructive/50" />
              
              <div className="flex flex-col items-center z-10">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2">
                  <Server className="w-8 h-8 text-muted-foreground" />
                </div>
                <span className="text-sm text-muted-foreground">Server</span>
              </div>
            </div>
          </motion.div>
        </div>

        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          {[
            { title: "ARP Spoofing", desc: "Poisoning ARP cache to redirect traffic" },
            { title: "DNS Spoofing", desc: "Manipulating DNS responses" },
            { title: "Session Hijacking", desc: "Stealing active session tokens" },
            { title: "SSL Hijacking", desc: "Intercepting encrypted connections" },
          ].map((attack, index) => (
            <motion.div
              key={attack.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="cyber-card p-5 border-destructive/20 hover:border-destructive/40 transition-colors group"
            >
              <h4 className="font-semibold text-foreground mb-2 group-hover:text-destructive transition-colors">
                {attack.title}
              </h4>
              <p className="text-sm text-muted-foreground">{attack.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MitMDiagram;