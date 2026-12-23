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
# Planet Island
w(){ grep -q "^$1 " $X || echo "$1 $2" >> $X; }
w lived "l ˈ ɪ v d"; w voted "v ˈ O ɾ ᵻ d"; w centimeters "s ˈ ɛ n t ə m ˌ i ɾ ə ɹ z"; w noticed "n ˈ O ɾ ə s t"; w questions "k w ˈ ɛ s ʧ ə n z"; w "sun's" "s ˈ ʌ n z"; w planets "p l ˈ æ n ə t s"
# body series
w swallowed "s w ˈ ɑ l O d"; w makes "m ˈ A k s"; w surrounded "s ə ɹ ˈ W n d ᵻ d"; w cpr "s ˌ i p ˌ i ˈ ɑ ɹ"; w carotene "k ˈ ɛ ɹ ə t ˌ i n"; w brushed "b ɹ ˈ ʌ ʃ t"; w cracked "k ɹ ˈ æ k t"; w knuckles "n ˈ ʌ k ᵊ l z"; w carrots "k ˈ ɛ ɹ ə t s"; w freezes "f ɹ ˈ i z ᵻ z"; w bacteria "b æ k t ˈ ɪ ɹ i ə"
w gets "ɡ ˈ ɛ t s"; w snot "s n ˈ ɑ t"
w ay "ˈ A"
