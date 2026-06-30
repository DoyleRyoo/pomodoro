let audioContextInstance = null;
let noiseNodeInstance = null;
let filterNodeInstance = null;
let gainNodeInstance = null;

const stopNodes = () => {
  try {
    if (noiseNodeInstance) {
      noiseNodeInstance.stop();
      noiseNodeInstance.disconnect();
      noiseNodeInstance = null;
    }
    if (filterNodeInstance) {
      filterNodeInstance.disconnect();
      filterNodeInstance = null;
    }
    if (gainNodeInstance) {
      gainNodeInstance.disconnect();
      gainNodeInstance = null;
    }
  } catch (err) {
    console.warn('Error cleanup nodes:', err);
  }
};

export const audioSynth = {
  start: (soundType) => {
    if (soundType === 'NONE') {
      audioSynth.stop();
      return;
    }

    try {
      if (!audioContextInstance) {
        audioContextInstance = new (window.AudioContext || window.webkitAudioContext)();
      }

      const ctx = audioContextInstance;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      stopNodes();

      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      if (soundType === 'WHITE_NOISE') {
        filter.type = 'lowpass';
        filter.frequency.value = 4000;
        gain.gain.value = 0.04;
      } else if (soundType === 'RAIN') {
        filter.type = 'bandpass';
        filter.frequency.value = 800;
        filter.Q.value = 0.5;
        gain.gain.value = 0.08;
      } else if (soundType === 'CAFE') {
        filter.type = 'lowpass';
        filter.frequency.value = 350;
        gain.gain.value = 0.12;
      }

      noiseSource.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noiseSource.start();

      noiseNodeInstance = noiseSource;
      filterNodeInstance = filter;
      gainNodeInstance = gain;
    } catch (err) {
      console.error('Web Audio Ambient Synthesizer failure:', err);
    }
  },

  stop: () => {
    stopNodes();
    if (audioContextInstance) {
      audioContextInstance.close().then(() => {
        audioContextInstance = null;
      });
    }
  },

  playAlarm: () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const playBeep = (delay, freq, duration) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.value = freq;
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0, audioCtx.currentTime + delay);
        gain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + delay + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + duration);
        
        osc.start(audioCtx.currentTime + delay);
        osc.stop(audioCtx.currentTime + delay + duration);
      };

      // Triple alarm beep
      playBeep(0, 880, 0.4);
      playBeep(0.5, 880, 0.4);
      playBeep(1.0, 880, 0.6);

      if ('vibrate' in navigator) {
        navigator.vibrate([200, 100, 200, 100, 300]);
      }
    } catch (err) {
      console.error('Fail to play synthesised buzzer:', err);
    }
  }
};
