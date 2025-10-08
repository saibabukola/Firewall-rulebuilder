import React, { useState } from 'react';
import { Copy, Check, Terminal, Code } from 'lucide-react';

interface FirewallRule {
  name: string;
  protocol: 'tcp' | 'udp';
  port: string;
  action: 'allow' | 'deny';
  direction: 'in' | 'out';
}

const RuleBuilder: React.FC = () => {
  const [rule, setRule] = useState<FirewallRule>({
    name: '',
    protocol: 'tcp',
    port: '',
    action: 'allow',
    direction: 'in'
  });

  const [generatedCommands, setGeneratedCommands] = useState<{
    ufw: string;
    iptables: string;
  } | null>(null);

  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const generateUFWCommand = (rule: FirewallRule): string => {
    const direction = rule.direction === 'in' ? 'from any to any' : 'out';
    return `ufw ${rule.action} ${direction} port ${rule.port}/${rule.protocol}`;
  };

  const generateIptablesCommand = (rule: FirewallRule): string => {
    const chain = rule.direction === 'in' ? 'INPUT' : 'OUTPUT';
    const target = rule.action === 'allow' ? 'ACCEPT' : 'DROP';
    const protocol = rule.protocol.toUpperCase();
    
    if (rule.direction === 'in') {
      return `iptables -A ${chain} -p ${protocol} --dport ${rule.port} -j ${target}`;
    } else {
      return `iptables -A ${chain} -p ${protocol} --sport ${rule.port} -j ${target}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!rule.port || !rule.name) {
      return;
    }

    const commands = {
      ufw: generateUFWCommand(rule),
      iptables: generateIptablesCommand(rule)
    };

    setGeneratedCommands(commands);
  };

  const copyToClipboard = async (command: string, type: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCommand(type);
      setTimeout(() => setCopiedCommand(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section id="builder" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Build Your Firewall Rule
          </h2>
          <p className="text-lg text-gray-600">
            Configure your firewall settings and generate commands instantly
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Rule Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={rule.name}
                    onChange={(e) => setRule({ ...rule, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    placeholder="e.g., SSH Access"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="port" className="block text-sm font-medium text-gray-700 mb-2">
                    Port Number
                  </label>
                  <input
                    type="number"
                    id="port"
                    value={rule.port}
                    onChange={(e) => setRule({ ...rule, port: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    placeholder="e.g., 22"
                    min="1"
                    max="65535"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="protocol" className="block text-sm font-medium text-gray-700 mb-2">
                    Protocol
                  </label>
                  <select
                    id="protocol"
                    value={rule.protocol}
                    onChange={(e) => setRule({ ...rule, protocol: e.target.value as 'tcp' | 'udp' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  >
                    <option value="tcp">TCP</option>
                    <option value="udp">UDP</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="action" className="block text-sm font-medium text-gray-700 mb-2">
                    Action
                  </label>
                  <select
                    id="action"
                    value={rule.action}
                    onChange={(e) => setRule({ ...rule, action: e.target.value as 'allow' | 'deny' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  >
                    <option value="allow">Allow</option>
                    <option value="deny">Deny</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="direction" className="block text-sm font-medium text-gray-700 mb-2">
                    Direction
                  </label>
                  <select
                    id="direction"
                    value={rule.direction}
                    onChange={(e) => setRule({ ...rule, direction: e.target.value as 'in' | 'out' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  >
                    <option value="in">Inbound</option>
                    <option value="out">Outbound</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Generate Firewall Commands
              </button>
            </form>
          </div>

          {generatedCommands && (
            <div className="border-t border-gray-200 bg-gray-50 p-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Generated Commands</h3>
              
              <div className="space-y-6">
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Terminal className="h-5 w-5 text-orange-600" />
                      <span className="font-medium text-gray-900">UFW Command</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(generatedCommands.ufw, 'ufw')}
                      className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    >
                      {copiedCommand === 'ufw' ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-4">
                    <code className="text-sm text-gray-800 break-all">{generatedCommands.ufw}</code>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Code className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-gray-900">iptables Command</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(generatedCommands.iptables, 'iptables')}
                      className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    >
                      {copiedCommand === 'iptables' ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-4">
                    <code className="text-sm text-gray-800 break-all">{generatedCommands.iptables}</code>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Always test firewall rules in a safe environment before applying them to production systems. 
                  Make sure you have alternative access methods available.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RuleBuilder;