import 'package:flutter/material.dart';

void main() {
  runApp(const LabApp());
}

// StatelessWidget dipakai karena tampilan halaman ini statis (tidak punya state berubah)
class LabApp extends StatelessWidget {
  const LabApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Portal Laboratorium',
      home: Scaffold(
        appBar: AppBar(title: const Text('Laboratorium')),
        body: const Center(
          child: Text('Selamat datang di praktikum!'),
        ),
      ),
    );
  }
}
