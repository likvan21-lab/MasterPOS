// LESSON 2 - STEP 6: Counter controller
// PURPOSE: atomic sequence generator for invoice numbers and counter listing

// 1. Load Counter model
const Counter = require('../model/Counter');

// 2. Helper to get next sequence value atomically
const getNextSequence = async (name) => {
  // 1. Atomically increment sequence counter using $inc
  const counter = await Counter.findOneAndUpdate(
    { _id: name },
    { $inc: { sequence_value: 1 } },
    { returnDocument: 'after', upsert: true }
  );

  // 2. Return updated sequence value
  return counter.sequence_value; //1
};

// 3. List all counters (admin only)
const getCounters = async (req, res) => {
  try {
    // 1. Read counters from database
    const counters = await Counter.find();

    // 2. Send response
    res.status(200).json({
      status: 'success',
      data: {
        count: counters.length,
        counters,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

module.exports = { getNextSequence, getCounters };
