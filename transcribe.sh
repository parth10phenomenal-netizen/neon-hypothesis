#!/usr/bin/env bash
# Usage: ./transcribe.sh path/to/voiceover.wav [model]   -> writes word-timed JSON next to the audio
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
AUDIO="$1"; MODEL="${2:-large-v3}"
export PYANNOTE_METRICS_ENABLED=0 NLTK_DATA="$DIR/.venv-whisperx/nltk_data"
"$DIR/.venv-whisperx/bin/whisperx" "$AUDIO" --model "$MODEL" --language en \
  --device cpu --compute_type int8 --output_format json --output_dir "$(dirname "$AUDIO")"
