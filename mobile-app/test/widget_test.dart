import 'package:flutter_test/flutter_test.dart';
import 'package:jioms_mobile/main.dart';

void main() {
  testWidgets('login opens seller dashboard', (WidgetTester tester) async {
    await tester.pumpWidget(const JiomsApp());

    expect(find.text('Welcome back'), findsOneWidget);
    await tester.tap(find.text('Sign in'));
    await tester.pumpAndSettle();

    expect(find.text('Good morning,'), findsOneWidget);
    expect(find.text('Quick Actions'), findsOneWidget);
  });

  testWidgets('new order action opens order form', (WidgetTester tester) async {
    await tester.pumpWidget(const JiomsApp());
    await tester.tap(find.text('Sign in'));
    await tester.pumpAndSettle();

    await tester.tap(find.text('New Order'));
    await tester.pumpAndSettle();

    expect(find.text('Create new order'), findsOneWidget);
  });
}
