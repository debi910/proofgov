import React from 'react';

const ProofChain = ({ chain }) => {
    if (!chain || chain.length === 0) return null;

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 mt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-xl">⛓️</span> Proof of Action Chain
            </h3>

            <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />

                <div className="space-y-6">
                    {chain.map((block, index) => (
                        <div key={index} className="relative flex items-start ml-4 pl-4">
                            <div className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-blue-500 border-2 border-white" />

                            <div className="flex-1 bg-gray-50 p-3 rounded text-sm font-mono border border-gray-100">
                                <div className="flex justify-between text-xs text-gray-500 mb-1">
                                    <span>Block #{index + 1}</span>
                                    <span>{new Date(block.timestamp).toLocaleString()}</span>
                                </div>

                                <div className="mb-2">
                                    <span className="font-bold text-blue-700">{block.action}</span>
                                    <span className="text-gray-600"> by </span>
                                    <span className="font-semibold">{block.role}</span>
                                </div>

                                <div className="grid grid-cols-1 gap-1 text-xs text-gray-400 break-all">
                                    <div>
                                        <span className="font-semibold text-gray-500">Prev:</span> {block.prevHash}
                                    </div>
                                    <div>
                                        <span className="font-semibold text-gray-500">Hash:</span> {block.hash}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-4 pt-4 border-t text-xs text-center text-gray-400">
                🔒 Cryptographically Linked & Immutable Record
            </div>
        </div>
    );
};

export default ProofChain;
