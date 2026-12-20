import 'package:flutter/material.dart';

void main() {
  runApp(const LabApp());
}

// StatelessWidget is used because this screen is static and holds no mutable state
class LabApp extends StatelessWidget {
  const LabApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Laboratory Portal',
      home: Scaffold(
        appBar: AppBar(title: const Text('Laboratory')),
        body: const Center(
          child: Text('Welcome to the practical lab!'),
        ),
      ),
    );
  }
}
