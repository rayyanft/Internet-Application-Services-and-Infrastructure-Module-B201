import 'package:flutter/material.dart';

void main() => runApp(const CounterApp());

class CounterApp extends StatelessWidget {
  const CounterApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: CounterPage());
  }
}

class CounterPage extends StatefulWidget {
  const CounterPage({super.key});

  @override
  State<CounterPage> createState() => _CounterPageState();
}

// Variabel state diletakkan di kelas State agar nilainya tidak ter-reset saat build() dipanggil ulang
class _CounterPageState extends State<CounterPage> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Penghitung Latihan')),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Jumlah latihan: $count'),
            ElevatedButton(
              onPressed: () {
                // setState memberi tahu Flutter untuk merender ulang UI dengan nilai terbaru
                setState(() {
                  count = count + 1;
                });
              },
              child: const Text('Tambah'),
            ),
            TextButton(
              onPressed: () {
                setState(() {
                  count = 0;
                });
              },
              child: const Text('Atur ulang'),
            ),
          ],
        ),
      ),
    );
  }
}
