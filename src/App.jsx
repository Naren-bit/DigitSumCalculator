import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [number, setNumber] = useState('');
    const [result, setResult] = useState(null);
    const [digits, setDigits] = useState([]);
    const [isCalculating, setIsCalculating] = useState(false);
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);

    const calculateDigitSum = () => {
        if (!number || isNaN(number)) return;

        setIsCalculating(true);
        const num = Math.abs(parseInt(number));
        const digitArray = num.toString().split('').map(Number);
        const sum = digitArray.reduce((acc, digit) => acc + digit, 0);

        // Animate digits appearing
        setDigits([]);
        digitArray.forEach((digit, index) => {
            setTimeout(() => {
                setDigits(prev => [...prev, digit]);
            }, index * 150);
        });

        setTimeout(() => {
            setResult(sum);
            setIsCalculating(false);

            // Add to history
            const historyItem = {
                number: num,
                digits: digitArray,
                sum: sum,
                timestamp: new Date().toLocaleTimeString()
            };
            setHistory(prev => [historyItem, ...prev.slice(0, 9)]);
        }, digitArray.length * 150 + 300);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            calculateDigitSum();
        }
    };

    const clearAll = () => {
        setNumber('');
        setResult(null);
        setDigits([]);
    };

    const clearHistory = () => {
        setHistory([]);
    };

    return (
        <div className="app-container">
            {/* Floating particles */}
            <div className="particles">
                {[...Array(20)].map((_, i) => (
                    <div key={i} className="particle" style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        animationDuration: `${10 + Math.random() * 20}s`
                    }} />
                ))}
            </div>

            <div className="calculator-card">
                {/* Header */}
                <div className="header">
                    <div className="logo">
                        <span className="logo-icon">∑</span>
                    </div>
                    <h1>Digit Sum Calculator</h1>
                    <p className="subtitle">Enter a number to find the sum of its digits</p>
                </div>

                {/* Input Section */}
                <div className="input-section">
                    <div className="input-wrapper">
                        <input
                            type="text"
                            value={number}
                            onChange={(e) => setNumber(e.target.value.replace(/[^0-9-]/g, ''))}
                            onKeyPress={handleKeyPress}
                            placeholder="Enter a number..."
                            className="number-input"
                        />
                        <div className="input-glow"></div>
                    </div>

                    <div className="button-group">
                        <button
                            className="calculate-btn"
                            onClick={calculateDigitSum}
                            disabled={!number || isCalculating}
                        >
                            {isCalculating ? (
                                <span className="loading-dots">
                                    <span>.</span><span>.</span><span>.</span>
                                </span>
                            ) : (
                                <>
                                    <span className="btn-icon">⚡</span>
                                    Calculate
                                </>
                            )}
                        </button>
                        <button className="clear-btn" onClick={clearAll}>
                            <span className="btn-icon">✕</span>
                            Clear
                        </button>
                    </div>
                </div>

                {/* Result Section */}
                {digits.length > 0 && (
                    <div className="result-section">
                        <div className="digits-breakdown">
                            <h3>Digit Breakdown</h3>
                            <div className="digits-display">
                                {digits.map((digit, index) => (
                                    <React.Fragment key={index}>
                                        <span className="digit-box" style={{ animationDelay: `${index * 0.1}s` }}>
                                            {digit}
                                        </span>
                                        {index < digits.length - 1 && (
                                            <span className="operator">+</span>
                                        )}
                                    </React.Fragment>
                                ))}
                                {result !== null && (
                                    <>
                                        <span className="operator">=</span>
                                        <span className="result-box">{result}</span>
                                    </>
                                )}
                            </div>
                        </div>

                        {result !== null && (
                            <div className="sum-result">
                                <div className="result-label">Sum of Digits</div>
                                <div className="result-value">{result}</div>
                                <div className="result-info">
                                    {digits.length} digit{digits.length > 1 ? 's' : ''} in the number
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* History Toggle */}
                <div className="history-section">
                    <button
                        className="history-toggle"
                        onClick={() => setShowHistory(!showHistory)}
                    >
                        <span className="btn-icon">📜</span>
                        {showHistory ? 'Hide History' : 'Show History'}
                        {history.length > 0 && (
                            <span className="history-badge">{history.length}</span>
                        )}
                    </button>

                    {showHistory && (
                        <div className="history-panel">
                            {history.length === 0 ? (
                                <div className="empty-history">No calculations yet</div>
                            ) : (
                                <>
                                    <div className="history-header">
                                        <span>Recent Calculations</span>
                                        <button className="clear-history-btn" onClick={clearHistory}>
                                            Clear All
                                        </button>
                                    </div>
                                    <div className="history-list">
                                        {history.map((item, index) => (
                                            <div key={index} className="history-item">
                                                <div className="history-number">{item.number}</div>
                                                <div className="history-arrow">→</div>
                                                <div className="history-sum">{item.sum}</div>
                                                <div className="history-time">{item.timestamp}</div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="footer">
                    <p>Made with 💜 using React</p>
                </div>
            </div>
        </div>
    );
}

export default App;
