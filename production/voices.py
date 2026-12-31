from scipy.io import wavfile as sf
import numpy as np
from kokoro_onnx import Kokoro
k=Kokoro("kokoro.onnx","voices.bin")
lines=[('bm_george',.93,'Rome! Salute your champion!'), ('bf_emma',1.00,'Wait. He’s moving.'), ('bm_lewis',1.25,'Get away from him!'), ('bm_george',1.13,'Seal the gates!')]
for i,(voice,speed,words) in enumerate(lines):
 samples,fs=k.create(words,voice=voice,speed=speed,lang="en-gb")
 print(voice,len(samples)/fs)
 sf.write('vox%d.wav'%i,fs,samples/max(abs(samples))*.94)
