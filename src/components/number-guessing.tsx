"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NumberGuessing() {
    const [gameStarted, setGameStarted] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [paused, setPaused] = useState(false);
    const [targetNumber, setTargetNumber] = useState(0);
    const [userGuess, setUserGuess] = useState("");
    const [attempts, setAttempts] = useState(0);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (gameStarted && !paused) {
            setTargetNumber(Math.floor(Math.random() * 10) + 1);
            setMessage("");
        }
    }, [gameStarted, paused]);

    const handleStartGame = () => {
        setGameStarted(true);
        setGameOver(false);
        setAttempts(0);
        setPaused(false);
        setUserGuess("");
        setMessage("");
    };

    const handlePauseGame = () => setPaused(true);
    const handleResumeGame = () => setPaused(false);

    const handleGuess = () => {
        const guessNum = parseInt(userGuess, 10);

        if (isNaN(guessNum) || guessNum < 1 || guessNum > 10) {
            setMessage("Please enter a number between 1 and 10!");
            return;
        }

        if (guessNum === targetNumber) {
            setGameOver(true);
            setMessage("");
        } else {
            setAttempts(attempts + 1);
            if (guessNum < targetNumber) {
                setMessage("Too low! Try a higher number 🔼");
            } else {
                setMessage("Too high! Try a lower number 🔽");
            }
        }

        setUserGuess("");
    };

    const handleTryAgain = () => {
        setGameStarted(false);
        setGameOver(false);
        setUserGuess("");
        setAttempts(0);
        setMessage("");
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-gray-950 via-indigo-950 to-purple-950 p-4">
            <Card className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-purple-500/30 shadow-2xl shadow-purple-900/40 rounded-2xl overflow-hidden">
                <CardHeader className="pb-2">
                    <CardTitle className="text-3xl font-extrabold text-center text-white drop-shadow-md">
                        🎲 Number Guessing
                    </CardTitle>
                    <p className="text-center text-purple-300 mt-1 text-sm">
                        Guess the number between 1 and 10!
                    </p>
                </CardHeader>

                <CardContent className="space-y-6 pt-2">
                    {!gameStarted && (
                        <Button
                            onClick={handleStartGame}
                            className="w-full bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-6 text-lg rounded-xl shadow-lg transition-all"
                        >
                            Start Game
                        </Button>
                    )}

                    {gameStarted && !gameOver && (
                        <>
                            <div className="flex justify-center gap-3">
                                {paused ? (
                                    <Button
                                        onClick={handleResumeGame}
                                        variant="outline"
                                        className="flex-1 border-purple-300 text-black hover:bg-purple-800/70 hover:text-white font-semibold shadow-md"
                                    >
                                        Resume
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={handlePauseGame}
                                        variant="outline"
                                        className="flex-1 border-purple-300 text-black hover:bg-purple-800/70 hover:text-white font-semibold shadow-md"
                                    >
                                        Pause
                                    </Button>
                                )}
                            </div>

                            {!paused && (
                                <div className="space-y-4">
                                    <div className="flex gap-3">
                                        <Input
                                            type="number"
                                            min={1}
                                            max={10}
                                            placeholder="Your guess..."
                                            value={userGuess}
                                            onChange={(e) => setUserGuess(e.target.value)}
                                            className="flex-1 bg-black/50 border-purple-500/50 text-white placeholder:text-purple-400 focus:border-purple-400 rounded-xl h-12 text-lg"
                                            onKeyDown={(e) => e.key === "Enter" && handleGuess()}
                                        />
                                        <Button
                                            onClick={handleGuess}
                                            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 rounded-xl h-12"
                                            disabled={!userGuess.trim()}
                                        >
                                            Guess
                                        </Button>
                                    </div>

                                    {/* Hint / Message display */}
                                    {message && (
                                        <p className="text-center text-yellow-400 font-medium text-lg animate-pulse">
                                            {message}
                                        </p>
                                    )}

                                    <div className="text-center">
                                        <span className="inline-block bg-purple-900/50 text-purple-200 px-4 py-2 rounded-full text-sm font-medium">
                                            Attempts: {attempts}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {gameOver && (
                        <div className="text-center space-y-6">
                            <div>
                                <p className="text-4xl mb-2">🎉</p>
                                <p className="text-2xl font-bold text-green-400">
                                    You Got It!
                                </p>
                                <p className="text-lg text-purple-200 mt-2">
                                    in {attempts} attempt{attempts !== 1 ? "s" : ""}
                                </p>
                            </div>

                            <Button
                                onClick={handleTryAgain}
                                className="w-full bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-6 text-lg rounded-xl shadow-lg transition-all"
                            >
                                Play Again
                            </Button>
                        </div>
                    )}
                    <p className="text-center text-xs text-purple-300/80 mt-6">
                        Created by <span className="font-semibold text-purple-200">Faria Usman</span> 💜
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}