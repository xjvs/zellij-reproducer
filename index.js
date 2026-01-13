#!/usr/bin/env node
import React, { useState, useEffect } from 'react';
import { render, Text, Box, useInput } from 'ink';

function App() {
	const [input, setInput] = useState('');
	const [showCursor, setShowCursor] = useState(true);

	// Blinking cursor effect
	useEffect(() => {
		const timer = setInterval(() => {
			setShowCursor(prev => !prev);
		}, 500);
		return () => clearInterval(timer);
	}, []);

	useInput((inputChar, key) => {
		if (key.return) {
			return;
		}

		if (key.backspace || key.delete) {
			setInput(input.slice(0, -1));
		} else if (!key.ctrl && !key.meta && inputChar) {
			setInput(input + inputChar);
		}
	});

	return React.createElement(
		Box,
		{ flexDirection: 'column' },
		React.createElement(Text, null, 'Input test program (Press Ctrl+C to exit)'),
		React.createElement(Text, null, '-----------------------------------------'),
		React.createElement(
			Box,
			null,
			React.createElement(Text, null, 'Your input: ' + input),
			React.createElement(Text, { color: 'green' }, showCursor ? '|' : ' ')
		)
	);
}

render(React.createElement(App));
