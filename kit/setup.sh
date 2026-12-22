#!/bin/bash
# One-time tools for a fresh workspace: voice model (Kokoro, Apache 2.0) and a speech checker.
set -e; mkdir -p ~/oops_models; cd ~/oops_models
python3 -c "import sherpa_onnx,soundfile,scipy,playwright" 2>/dev/null || pip install --break-system-packages -q sherpa-onnx soundfile scipy playwright
R=https://github.com/k2-fsa/sherpa-onnx/releases/download
[ -d kokoro-multi-lang-v1_0 ] || curl -sL $R/tts-models/kokoro-multi-lang-v1_0.tar.bz2 | tar xj
[ -d sherpa-onnx-whisper-base.en ] || curl -sL $R/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj
echo ready
# words that the voice model skips: give it their sounds (add new ones here)
X=kokoro-multi-lang-v1_0/lexicon-us-en.txt
grep -q "^minutes " $X || echo "minutes m ˈ ɪ n ə t s" >> $X
grep -q "^seasons " $X || echo "seasons s ˈ i z ᵊ n z" >> $X
grep -q "^earth's " $X || echo "earth's ˈ ɜ ɹ θ s" >> $X
grep -q "^delivered " $X || echo "delivered d ə l ˈ ɪ v ə ɹ d" >> $X
grep -q "^degrees " $X || echo "degrees d ə ɡ ɹ ˈ i z" >> $X
grep -q "^kilometers " $X || echo "kilometers k ə l ˈ ɑ m ə ɾ ə ɹ z" >> $X
