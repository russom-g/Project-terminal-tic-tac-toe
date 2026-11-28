import {describe, it, mock} from "node:test";
import assert from "node:assert/strict";
import {printBoard, checkIfNoMovesLeft} from "./board-printer.js";

describe("board-printer", () => {
	it("prints a 3x3 board with '_' converted to spaces", () => {
		const logMock = mock.method(console, "log", () => {});
		const board = [
			["X", "_", "_"],
			["_", "X", "_"],
			["O", "O", "X"],
		];

		printBoard(board);

		assert.equal(logMock.mock.callCount(), 6);
		assert.equal(logMock.mock.calls[0].arguments[0], " X |   |   ");
		assert.equal(logMock.mock.calls[2].arguments[0], "   | X |   ");
		assert.equal(logMock.mock.calls[4].arguments[0], " O | O | X ");

		logMock.mock.restore();
	});

	it("returns false when '_' moves remain", () => {
		const board = [
			["X", "O", "_"],
			["X", "X", "O"],
			["O", "X", "O"],
		];

		assert.equal(checkIfNoMovesLeft(board), false);
	});

	it("returns true when no '_' moves remain", () => {
		const board = [
			["X", "O", "X"],
			["X", "X", "O"],
			["O", "X", "O"],
		];

		assert.equal(checkIfNoMovesLeft(board), true);
	});
});
